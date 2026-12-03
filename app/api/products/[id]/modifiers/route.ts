import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { modifierGroups, modifiers, productModifiers } from '@/db/schema/modifiers';
import { eq, inArray } from 'drizzle-orm';

export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const productId = Number(params.id);

    const linkedGroups = await db
      .select({
        groupId: productModifiers.modifier_group_id,
      })
      .from(productModifiers)
      .where(eq(productModifiers.product_id, productId));

    if (linkedGroups.length === 0) {
      return NextResponse.json([]);
    }

    const groupIds = linkedGroups.map(lg => lg.groupId);

    const [allGroups, allModifiers] = await Promise.all([
      db.select().from(modifierGroups).where(inArray(modifierGroups.id, groupIds)),
      db.select().from(modifiers).where(inArray(modifiers.group_id, groupIds))
    ]);

    const finalData = allGroups.map(group => ({
      ...group,
      modifiers: allModifiers.filter(m => m.group_id === group.id)
    }));

    return NextResponse.json(finalData);
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: 'Failed to fetch modifiers' }, { status: 500 });
  }
}
