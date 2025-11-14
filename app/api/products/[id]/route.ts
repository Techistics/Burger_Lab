import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { products } from '@/db/schema/products';
import { product_categories } from '@/db/schema/product_categories';
import { eq } from 'drizzle-orm';

export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const id = Number(params.id);
    const product = await db.select().from(products).where(eq(products.id, id));
    if (!product.length) return NextResponse.json({ error: 'Not found' }, { status: 404 });

    const categories = await db
      .select()
      .from(product_categories)
      .where(eq(product_categories.product_id, id));

    return NextResponse.json({ ...product[0], categories });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: 'Failed to fetch product' }, { status: 500 });
  }
}

export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const id = Number(params.id);
    const {
      name,
      slug,
      description,
      price,
      stock,
      image_url,
      is_featured,
      is_hot_selling,
      is_night_deal,
      categories: category_ids,
    } = await req.json();

    const updated = await db
      .update(products)
      .set({
        name,
        slug,
        description,
        price,
        stock,
        image_url,
        is_featured: !!is_featured,
        is_hot_selling: !!is_hot_selling,
        is_night_deal: !!is_night_deal,
      })
      .where(eq(products.id, id))
      .returning();

    if (category_ids && Array.isArray(category_ids)) {
      await db.delete(product_categories).where(eq(product_categories.product_id, id));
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

export async function DELETE(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const id = Number(params.id);
    const deleted = await db.delete(products).where(eq(products.id, id)).returning();
    return NextResponse.json(deleted[0]);
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: 'Failed to delete product' }, { status: 500 });
  }
}
