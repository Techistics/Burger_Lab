// scripts/seed-modifiers.mjs
import { pgTable, serial, text, numeric, integer, boolean, timestamp } from "drizzle-orm/pg-core";
import { drizzle } from "drizzle-orm/node-postgres";
import pkg from "pg";
const { Client } = pkg;
import * as dotenv from "dotenv";

dotenv.config();

const client = new Client({
  connectionString: process.env.DATABASE_URL,
});

await client.connect();
const db = drizzle(client);

// Define tables (simplified for seed script)
const modifierGroups = pgTable("modifier_groups", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  min_selection: integer("min_selection").default(0),
  max_selection: integer("max_selection").default(1),
  is_required: boolean("is_required").default(false),
});

const modifiers = pgTable("modifiers", {
  id: serial("id").primaryKey(),
  group_id: integer("group_id"),
  name: text("name").notNull(),
  price_modifier: numeric("price_modifier").notNull(),
});

const productModifiers = pgTable("product_modifiers", {
  id: serial("id").primaryKey(),
  product_id: integer("product_id"),
  modifier_group_id: integer("modifier_group_id"),
});

const productsTable = pgTable("products", {
  id: serial("id").primaryKey(),
  name: text("name"),
});

try {
  console.log("Seeding modifiers...");

  // 1. Create Burger Modifiers
  const burgerAddons = await db.insert(modifierGroups).values({
    name: "Burger Add-ons",
    min_selection: 0,
    max_selection: 5,
    is_required: false,
  }).returning();

  await db.insert(modifiers).values([
    { group_id: burgerAddons[0].id, name: "Extra Cheese Slice", price_modifier: "50.00" },
    { group_id: burgerAddons[0].id, name: "Extra Beef Patty", price_modifier: "250.00" },
    { group_id: burgerAddons[0].id, name: "Caramelized Onions", price_modifier: "40.00" },
    { group_id: burgerAddons[0].id, name: "Jalapeños", price_modifier: "30.00" },
  ]);

  // 2. Create Pizza Modifiers
  const pizzaCrust = await db.insert(modifierGroups).values({
    name: "Crust Selection",
    min_selection: 1,
    max_selection: 1,
    is_required: true,
  }).returning();

  await db.insert(modifiers).values([
    { group_id: pizzaCrust[0].id, name: "Thin Crust", price_modifier: "0.00" },
    { group_id: pizzaCrust[0].id, name: "Pan Crust", price_modifier: "100.00" },
    { group_id: pizzaCrust[0].id, name: "Cheese Burst", price_modifier: "200.00" },
  ]);

  // 3. Link to some products
  // Find a burger and a pizza
  const burgers = await db.select().from(productsTable).where(
    // Using simple ILIKE search for demo
    // db.query... might be better but let's stick to basics
    // eq(productsTable.name, 'Burger') 
  );
  
  // For now, let's just link to the first few products as a demo
  const allProds = await db.select().from(productsTable).limit(10);
  
  if (allProds.length > 0) {
    // Link first product to burger addons
    await db.insert(productModifiers).values({
      product_id: allProds[0].id,
      modifier_group_id: burgerAddons[0].id,
    });
    
    // Link second product to pizza crust
    if (allProds.length > 1) {
      await db.insert(productModifiers).values({
        product_id: allProds[1].id,
        modifier_group_id: pizzaCrust[0].id,
      });
    }
  }

  console.log("Seeding complete!");
} catch (error) {
  console.error("Error seeding:", error);
} finally {
  await client.end();
}
