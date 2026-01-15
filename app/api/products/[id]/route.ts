import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { products } from '@/db/schema/products';
import { eq } from 'drizzle-orm';

export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const id = Number(params.id);
    const product = await db.select().from(products).where(eq(products.id, id));
    if (!product.length) return NextResponse.json({ error: 'Not found' }, { status: 404 });

    return NextResponse.json(product[0]);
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
      image_url,
      category_id,
      attributes,
    } = await req.json();

    const updated = await db
      .update(products)
      .set({
        name,
        slug,
        description,
        price,
        image_url,
        category_id,
        attributes,
        updated_at: new Date(),
      })
      .where(eq(products.id, id))
      .returning();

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
