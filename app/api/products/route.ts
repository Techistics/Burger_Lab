import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { products } from '@/db/schema/products';
import { eq } from 'drizzle-orm';

// Cache for 60 seconds
export const revalidate = 60;

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const categoryId = searchParams.get('category');

    // Optimization: Select only necessary fields for the product list
    const selectFields = {
      id: products.id,
      name: products.name,
      description: products.description,
      price: products.price,
      image_url: products.image_url,
    };

    let query;
    
    if (categoryId) {
      query = db
        .select(selectFields)
        .from(products)
        .where(eq(products.category_id, Number(categoryId)));
    } else {
      query = db.select(selectFields).from(products);
    }

    const productList = await query;
    return NextResponse.json(productList);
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
      category_id,
      attributes,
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
      category_id,
      attributes,
    }).returning();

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
      category_id,
      attributes,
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
