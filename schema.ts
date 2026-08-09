import { pgSchema, text, timestamp, uuid } from "drizzle-orm/pg-core";
import { authUsers } from "drizzle-orm/supabase";

// Base/general tables shared across every subsystem live in `common` — the
// same role `public` would normally play, named explicitly so it reads
// clearly next to each app's own schema ("blog", "lms", ...). Migrations for
// everything in this file are owned by THIS package only — run
// `npm run db:generate` / `db:push` from here, never from a consuming app.
export const commonSchema = pgSchema("common");

export const userCertificates = commonSchema.table("user_certificates", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id")
    .notNull()
    .references(() => authUsers.id, { onDelete: "cascade" }),
  text: text("text").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export type UserCertificate = typeof userCertificates.$inferSelect;
export type NewUserCertificate = typeof userCertificates.$inferInsert;
