// db/schema/orders.ts
import { pgTable, serial, integer, numeric, text, timestamp } from "drizzle-orm/pg-core";
import { users } from "./users";

export const orders = pgTable("orders", {
  id: serial("id").primaryKey(),
  user_id: integer("user_id").references(() => users.id).notNull(),
  total_amount: numeric("total_amount", { precision: 12, scale: 2 }).notNull(),
  status: text("status").default("pending").notNull(), // pending, preparing, out_for_delivery, delivered, cancelled
  delivery_address: text("delivery_address"),
  created_at: timestamp("created_at").defaultNow().notNull(),
  updated_at: timestamp("updated_at"),
});
