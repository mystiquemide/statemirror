import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client";
import { VENDOR_BASELINE } from "../lib/config";

async function main() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error("DATABASE_URL is not set.");
  }
  const prisma = new PrismaClient({
    adapter: new PrismaPg({ connectionString }),
  });
  try {
    const vendor = await prisma.vendor.upsert({
      where: { id: VENDOR_BASELINE.id },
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
    console.log("Seeded baseline vendor:", vendor.id, vendor.paymentDestination);
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
