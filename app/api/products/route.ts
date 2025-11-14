// app/api/products/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { products } from '@/db/schema/products';
import { product_categories } from '@/db/schema/product_categories';
import { eq } from 'drizzle-orm';

export async function GET() {
  try {
    const allProducts = await db
      .select()
      .from(products);

    return NextResponse.json(allProducts);
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: 'Failed to fetch products' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const {
      name,
      slug,
      description,
      price,
      image_url,
      stock,
      is_featured,
      is_hot_selling,
      is_night_deal,
      category_ids, // array of category ids
    } = await req.json();

    if (!name || !slug || !price) {
      return NextResponse.json({ error: 'Name, slug, and price are required' }, { status: 400 });
    }

    // Insert product
    const newProduct = await db.insert(products).values({
      name,
      slug,
      description,
      price,
      image_url,
      stock,
      is_featured: !!is_featured,
      is_hot_selling: !!is_hot_selling,
      is_night_deal: !!is_night_deal,
    }).returning();

    const productId = newProduct[0].id;

    // Link product to categories
    if (category_ids && Array.isArray(category_ids)) {
      await db.insert(product_categories).values(
        category_ids.map((catId: number) => ({
          product_id: productId,
          category_id: catId,
        }))
      );
    }

    return NextResponse.json(newProduct[0]);
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: 'Failed to create product' }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const {
      id,
      name,
      slug,
      description,
      price,
      image_url,
      stock,
      is_featured,
      is_hot_selling,
      is_night_deal,
      category_ids, // array of category ids
    } = await req.json();

    if (!id) return NextResponse.json({ error: 'Product ID is required' }, { status: 400 });

    // Update product
    const updated = await db.update(products)
      .set({
        name,
        slug,
        description,
        price,
        image_url,
        stock,
        is_featured: !!is_featured,
        is_hot_selling: !!is_hot_selling,
        is_night_deal: !!is_night_deal,
      })
      .where(eq(products.id, id))
      .returning();

    // Update categories
    if (category_ids && Array.isArray(category_ids)) {
      // First delete old links
      await db.delete(product_categories)
        .where(eq(product_categories.product_id, id));

      // Then insert new links
      await db.insert(product_categories).values(
        category_ids.map((catId: number) => ({
          product_id: id,
          category_id: catId,
        }))
      );
    }

    return NextResponse.json(updated[0]);
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: 'Failed to update product' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');

    if (!id) return NextResponse.json({ error: 'Product ID is required' }, { status: 400 });

    const deleted = await db.delete(products)
      .where(eq(products.id, Number(id)))
      .returning();

    return NextResponse.json(deleted);
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: 'Failed to delete product' }, { status: 500 });
  }
}
