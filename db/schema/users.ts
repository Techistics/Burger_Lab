// db/schema/users.ts
import { pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  name: text("name"),
  email: text("email").notNull(),
  password_hash: text("password_hash").notNull(),
  role: text("role").default("user").notNull(), // admin | user
  created_at: timestamp("created_at").defaultNow().notNull(),
});
