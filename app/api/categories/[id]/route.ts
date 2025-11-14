import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { categories } from '@/db/schema/categories';
import { eq } from 'drizzle-orm';

export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const id = Number(params.id);
    const category = await db.select().from(categories).where(eq(categories.id, id));
    if (!category.length) return NextResponse.json({ error: 'Not found' }, { status: 404 });
    return NextResponse.json(category[0]);
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: 'Failed to fetch category' }, { status: 500 });
  }
}

export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const id = Number(params.id);
    const { name, slug, description, image_url } = await req.json();

    const updated = await db
      .update(categories)
      .set({ name, slug, description, image_url })
      .where(eq(categories.id, id))
      .returning();

    return NextResponse.json(updated[0]);
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: 'Failed to update category' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const id = Number(params.id);
    const deleted = await db.delete(categories).where(eq(categories.id, id)).returning();
    return NextResponse.json(deleted[0]);
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: 'Failed to delete category' }, { status: 500 });
  }
}
