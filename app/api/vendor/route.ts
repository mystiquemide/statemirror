import { NextResponse } from "next/server";
import {
  approveDestinationChange,
  getVendor,
  ValidationError,
} from "@/lib/persistence";

export const dynamic = "force-dynamic";

// Independent, server-backed read of the durable vendor record.
export async function GET() {
  const vendor = await getVendor();
  return NextResponse.json({ vendor });
}

// Operator submits a new payment destination.
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const destination = (body as { destination?: unknown } | null)?.destination;

  try {
    const result = await approveDestinationChange(destination);
    return NextResponse.json(result, { status: 200 });
  } catch (err) {
    if (err instanceof ValidationError) {
      return NextResponse.json({ error: err.message }, { status: 400 });
    }
    return NextResponse.json({ error: "Internal error." }, { status: 500 });
  }
}
