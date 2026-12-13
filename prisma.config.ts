import { defineConfig, env } from "prisma/config";

export default defineConfig({
  schema: "libs/be/database/prisma/schema.prisma",
  migrations: {
    path: "libs/be/database/prisma/migrations",
    seed: "tsx libs/be/database/prisma/seed.ts",
  },
  datasource: {
    url: "postgresql://postgres:postgres@localhost:5432/postgres?schema=public",
  },
});
