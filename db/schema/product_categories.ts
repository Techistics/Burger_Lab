// db/schema/product_categories.ts
import { pgTable, serial, integer } from "drizzle-orm/pg-core";
import { products } from "./products";
import { categories } from "./categories";

export const product_categories = pgTable("product_categories", {
  id: serial("id").primaryKey(),
  product_id: integer("product_id")
    .references(() => products.id, { onDelete: "cascade" })
    .notNull(),
  category_id: integer("category_id")
    .references(() => categories.id, { onDelete: "cascade" })
    .notNull(),
});
