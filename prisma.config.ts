import "dotenv/config";
import { defineConfig } from "prisma/config";

// Prisma 7 loads .env via dotenv here (it is not auto-loaded).
// Used by the Prisma CLI (generate/migrate/seed); the Next.js runtime
// resolves DATABASE_URL through env("DATABASE_URL") in schema.prisma.
export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    url: process.env["DATABASE_URL"],
  },
});
