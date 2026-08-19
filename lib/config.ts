// Fixed identifiers and baseline for the single demo vendor.
// All values are demo identifiers only — never real bank/wallet credentials.

export const VENDOR_ID = "demo-vendor";

export const VENDOR_BASELINE = {
  id: VENDOR_ID,
  name: "Northwind Supplies",
  paymentDestination: "acct-OLD-1001",
} as const;

// A suggested "new" value used by the UI placeholder and the Kane test.
export const SUGGESTED_NEW_DESTINATION = "acct-NEW-2002";

// Destination validation bounds (see normalizeDestination).
export const DESTINATION_MIN_LENGTH = 3;
export const DESTINATION_MAX_LENGTH = 64;
export const DESTINATION_PATTERN = /^[A-Za-z0-9:_-]+$/;
