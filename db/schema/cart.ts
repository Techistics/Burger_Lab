import { pgTable, serial, integer, text, timestamp } from "drizzle-orm/pg-core";

export const carts = pgTable("carts", {
  id: serial("id").primaryKey(),
  user_id: integer("user_id").notNull(),         // link to users table
  product_id: integer("product_id").notNull(),   // link to products table
  quantity: integer("quantity").default(1).notNull(),
  created_at: timestamp("created_at").defaultNow().notNull(),
  updated_at: timestamp("updated_at").defaultNow().notNull(),
});
