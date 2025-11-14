// app/api/categories/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db'; // your Drizzle client
import { categories } from '@/db/schema/categories';
import { eq } from 'drizzle-orm';

export async function GET() {
  try {
    const allCategories = await db.select().from(categories);
    return NextResponse.json(allCategories);
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: 'Failed to fetch categories' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const { name, slug, description, image_url } = await req.json();

    if (!name || !slug) {
      return NextResponse.json({ error: 'Name and slug are required' }, { status: 400 });
    }

    const newCategory = await db.insert(categories).values({
      name,
      slug,
      description,
      image_url,
    }).returning();

    return NextResponse.json(newCategory);
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: 'Failed to create category' }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const { id, name, slug, description, image_url } = await req.json();

    if (!id) return NextResponse.json({ error: 'Category ID is required' }, { status: 400 });

    const updated = await db.update(categories)
      .set({ name, slug, description, image_url })
      .where(eq(categories.id, id))
      .returning();

    return NextResponse.json(updated);
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: 'Failed to update category' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');

    if (!id) return NextResponse.json({ error: 'Category ID is required' }, { status: 400 });

    const deleted = await db.delete(categories)
      .where(eq(categories.id, Number(id)))
      .returning();

    return NextResponse.json(deleted);
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: 'Failed to delete category' }, { status: 500 });
  }
}
