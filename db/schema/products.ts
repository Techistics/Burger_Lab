// db/schema/products.ts
import {
  pgTable,
  serial,
  text,
  integer,
  numeric,
  boolean,
  timestamp,
} from "drizzle-orm/pg-core";

export const products = pgTable("products", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  slug: text("slug").notNull(),
  description: text("description"),
  price: numeric("price", { precision: 10, scale: 2 }).notNull(),
  image_url: text("image_url"),
  stock: integer("stock"),
  is_featured: boolean("is_featured").default(false).notNull(),
  is_hot_selling: boolean("is_hot_selling").default(false).notNull(),
  is_night_deal: boolean("is_night_deal").default(false).notNull(),
  is_active: boolean("is_active").default(true).notNull(),
  created_at: timestamp("created_at").defaultNow().notNull(),
  updated_at: timestamp("updated_at"),
});
