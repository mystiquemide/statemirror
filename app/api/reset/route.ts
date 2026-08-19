import { NextResponse } from "next/server";
import { resetVendor } from "@/lib/persistence";

export const dynamic = "force-dynamic";

// Deterministically restore the demo baseline for a fresh run.
export async function POST() {
  const vendor = await resetVendor();
  return NextResponse.json({ status: "reset", vendor });
}
