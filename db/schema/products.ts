// // db/schema/products.ts
// import {
//   pgTable,
//   serial,
//   text,
//   integer,
//   numeric,
//   boolean,
//   timestamp,
// } from "drizzle-orm/pg-core";

// export const products = pgTable("products", {
//   id: serial("id").primaryKey(),
//   name: text("name").notNull(),
//   slug: text("slug").notNull(),
//   description: text("description"),
//   price: numeric("price", { precision: 10, scale: 2 }).notNull(),
//   image_url: text("image_url"),
//   stock: integer("stock"),
//   is_featured: boolean("is_featured").default(false).notNull(),
//   is_hot_selling: boolean("is_hot_selling").default(false).notNull(),
//   is_night_deal: boolean("is_night_deal").default(false).notNull(),
//   is_active: boolean("is_active").default(true).notNull(),
//   created_at: timestamp("created_at").defaultNow().notNull(),
//   updated_at: timestamp("updated_at"),
// });


// db/schema/products.ts
import {
  pgTable,
  serial,
  text,
  integer,
  numeric,
  boolean,
  timestamp,
  index,
  jsonb,
} from "drizzle-orm/pg-core";
import { categories } from "./categories";

export const products = pgTable(
  "products",
  {
    id: serial("id").primaryKey(),

    name: text("name").notNull(),
    slug: text("slug").notNull(),

    description: text("description"),
    price: numeric("price", { precision: 10, scale: 2 }).notNull(),

    image_url: text("image_url"),

    /** 🔑 Category relation */
    category_id: integer("category_id")
      .references(() => categories.id, {
        onDelete: "restrict", // prevents deleting category with products
      }),

    /** 📊 Dynamic restaurant attributes (e.g., calories, spice level) */
    attributes: jsonb("attributes"),

    is_active: boolean("is_active").default(true).notNull(),

    created_at: timestamp("created_at").defaultNow().notNull(),
    updated_at: timestamp("updated_at"),
  },
  (table) => ({
    /** 🚀 Performance index */
    categoryIdx: index("products_category_idx").on(table.category_id),
  })
);
