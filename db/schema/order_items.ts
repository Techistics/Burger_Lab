// db/schema/order_items.ts
import { pgTable, serial, integer, numeric } from "drizzle-orm/pg-core";
import { orders } from "./orders";
import { products } from "./products";

export const order_items = pgTable("order_items", {
  id: serial("id").primaryKey(),
  order_id: integer("order_id").references(() => orders.id).notNull(),
  product_id: integer("product_id").references(() => products.id).notNull(),
  quantity: integer("quantity").notNull(),
  price: numeric("price", { precision: 10, scale: 2 }).notNull(), // price at time of order
});
