// Load Next.js local environment values for Prisma CLI commands too.
import dotenv from "dotenv";
import { defineConfig, env } from "prisma/config";

dotenv.config({ path: ".env.local" });
dotenv.config();

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    // Prisma 7: URL lives here, not in schema.prisma
    url: env("DATABASE_URL"),
  },
});
