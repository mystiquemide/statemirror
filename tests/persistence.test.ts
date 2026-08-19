import { beforeEach, describe, expect, it } from "vitest";
import {
  approveDestinationChange,
  getVendor,
  normalizeDestination,
  resetVendor,
  ValidationError,
} from "@/lib/persistence";
import { SUGGESTED_NEW_DESTINATION, VENDOR_BASELINE } from "@/lib/config";

describe("StateMirror false-success defect (Slice 1)", () => {
  beforeEach(async () => {
    await resetVendor();
  });

  it("reads the durable baseline destination", async () => {
    const vendor = await getVendor();
    expect(vendor.paymentDestination).toBe(VENDOR_BASELINE.paymentDestination);
    expect(vendor.version).toBe(1);
  });

  it("persists the approved destination to the durable record", async () => {
    const result = await approveDestinationChange(SUGGESTED_NEW_DESTINATION);
    expect(result.status).toBe("approved");
    expect(result.requestedDestination).toBe(SUGGESTED_NEW_DESTINATION);

    // Independent durable read now returns the new value (repaired behavior).
    const durable = await getVendor();
    expect(durable.paymentDestination).toBe(SUGGESTED_NEW_DESTINATION);
  });

  it("rejects invalid input before any mutation", async () => {
    await expect(approveDestinationChange("")).rejects.toBeInstanceOf(ValidationError);
    await expect(approveDestinationChange("has spaces and !")).rejects.toBeInstanceOf(
      ValidationError
    );
    await expect(approveDestinationChange(123)).rejects.toBeInstanceOf(ValidationError);
  });

  it("normalizes surrounding whitespace", () => {
    expect(normalizeDestination(`  ${SUGGESTED_NEW_DESTINATION}  `)).toBe(
      SUGGESTED_NEW_DESTINATION
    );
  });

  it("reset restores the baseline without error", async () => {
    await approveDestinationChange(SUGGESTED_NEW_DESTINATION);
    const vendor = await resetVendor();
    expect(vendor.paymentDestination).toBe(VENDOR_BASELINE.paymentDestination);
    expect(vendor.version).toBe(1);
  });
});
