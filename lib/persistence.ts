import { prisma } from "@/lib/db";
import {
  DESTINATION_MAX_LENGTH,
  DESTINATION_MIN_LENGTH,
  DESTINATION_PATTERN,
  VENDOR_BASELINE,
  VENDOR_ID,
} from "@/lib/config";

export class ValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ValidationError";
  }
}

export type VendorRecord = {
  id: string;
  name: string;
  paymentDestination: string;
  version: number;
  createdAt: Date;
  updatedAt: Date;
};

export type ApprovalResult = {
  status: "approved";
  requestedDestination: string;
  vendor: VendorRecord;
};

/** Validate and normalize an operator-submitted destination (untrusted input). */
export function normalizeDestination(raw: unknown): string {
  if (typeof raw !== "string") {
    throw new ValidationError("Destination is required.");
  }
  const value = raw.trim().replace(/\s+/g, "");
  if (value.length < DESTINATION_MIN_LENGTH) {
    throw new ValidationError(
      `Destination must be at least ${DESTINATION_MIN_LENGTH} characters.`
    );
  }
  if (value.length > DESTINATION_MAX_LENGTH) {
    throw new ValidationError(
      `Destination must be at most ${DESTINATION_MAX_LENGTH} characters.`
    );
  }
  if (!DESTINATION_PATTERN.test(value)) {
    throw new ValidationError(
      "Destination may contain only letters, digits, ':', '-' and '_'."
    );
  }
  return value;
}

/** Read the durable, server-side vendor record (source of truth). */
export async function getVendor(): Promise<VendorRecord> {
  const vendor = await prisma.vendor.findUnique({ where: { id: VENDOR_ID } });
  if (!vendor) {
    return resetVendor();
  }
  return vendor;
}

/** Restore the deterministic demo baseline without deleting historical evidence. */
export async function resetVendor(): Promise<VendorRecord> {
  return prisma.vendor.upsert({
    where: { id: VENDOR_ID },
    update: {
      name: VENDOR_BASELINE.name,
      paymentDestination: VENDOR_BASELINE.paymentDestination,
      version: 1,
    },
    create: {
      id: VENDOR_BASELINE.id,
      name: VENDOR_BASELINE.name,
      paymentDestination: VENDOR_BASELINE.paymentDestination,
      version: 1,
    },
  });
}

/**
 * Slice 1 defective baseline (the false-success defect).
 *
 * The operator's change is validated and reported as `approved`, but the
 * durable Vendor record is intentionally NOT updated here. On the next
 * server-side read (getVendor), the old destination is returned — visible
 * success diverges from durable state.
 *
 * The Slice 3 repair must persist `destination` to the database (a
 * prisma.vendor.update on VENDOR_ID that also bumps `version`) so the value
 * survives an independent reload.
 */
export async function approveDestinationChange(
  rawDestination: unknown
): Promise<ApprovalResult> {
  const destination = normalizeDestination(rawDestination);
  const current = await getVendor();

  // Durable write is missing on purpose (see the doc comment above).
  const approvedView: VendorRecord = {
    ...current,
    paymentDestination: destination,
  };

  return {
    status: "approved",
    requestedDestination: destination,
    vendor: approvedView,
  };
}
