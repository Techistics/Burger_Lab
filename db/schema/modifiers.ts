// db/schema/modifiers.ts
import {
  pgTable,
  serial,
  text,
  numeric,
  integer,
  boolean,
  timestamp,
} from "drizzle-orm/pg-core";
import { products } from "./products";

/**
 * Groups like "Choose Your Protein", "Extra Toppings", "Crust Selection"
 */
export const modifierGroups = pgTable("modifier_groups", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description"),
  min_selection: integer("min_selection").default(0).notNull(),
  max_selection: integer("max_selection").default(1).notNull(),
  is_required: boolean("is_required").default(false).notNull(),
  created_at: timestamp("created_at").defaultNow().notNull(),
  updated_at: timestamp("updated_at"),
});

/**
 * Individual items like "Beef Patty", "Thin Crust", "Extra Cheese"
 */
export const modifiers = pgTable("modifiers", {
  id: serial("id").primaryKey(),
  group_id: integer("group_id")
    .references(() => modifierGroups.id, { onDelete: "cascade" })
    .notNull(),
  name: text("name").notNull(),
  price_modifier: numeric("price_modifier", { precision: 10, scale: 2 })
    .default("0.00")
    .notNull(),
  is_active: boolean("is_active").default(true).notNull(),
  created_at: timestamp("created_at").defaultNow().notNull(),
  updated_at: timestamp("updated_at"),
});

/**
 * Junction table to link products to modifier groups they support
 */
export const productModifiers = pgTable("product_modifiers", {
  id: serial("id").primaryKey(),
  product_id: integer("product_id")
    .references(() => products.id, { onDelete: "cascade" })
    .notNull(),
  modifier_group_id: integer("modifier_group_id")
    .references(() => modifierGroups.id, { onDelete: "cascade" })
    .notNull(),
  created_at: timestamp("created_at").defaultNow().notNull(),
});
