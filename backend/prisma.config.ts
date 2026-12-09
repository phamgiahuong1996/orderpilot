import { existsSync } from "node:fs";
import { defineConfig } from "prisma/config";

// Local development reads .env; servers provide real environment variables.
if (existsSync(".env")) {
  process.loadEnvFile();
}

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    url: process.env.DATABASE_URL,
  },
});
