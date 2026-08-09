import { defineConfig } from "drizzle-kit";

export default defineConfig({
  out: "./drizzle",
  schema: "./schema.ts",
  dialect: "postgresql",
  schemaFilter: ["common"],
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
});
