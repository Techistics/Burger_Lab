import { db } from "@/db";        // your Drizzle DB instance
import { categories } from "@/db/schema/categories";

/**
 * Insert a new category with image URL
 */
export async function createCategory({
  name,
  slug,
  description,
  imageUrl,
}: {
  name: string;
  slug: string;
  description?: string;
  imageUrl?: string;
}) {
  const result = await db.insert(categories).values({
    name,
    slug,
    description,
    image_url: imageUrl,
  }).returning();

  return result[0]; // returning inserted row
}
