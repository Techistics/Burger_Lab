// app/api/orders/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { orders } from '@/db/schema/orders';
import { order_items } from '@/db/schema/order_items';
import { eq } from 'drizzle-orm';


export async function PATCH(req: NextRequest) {
  try {
    const { id, status, delivery_address } = await req.json();

    if (!id) return NextResponse.json({ error: 'Order ID is required' }, { status: 400 });

    const updatedOrder = await db.update(orders)
      .set({ status, delivery_address })
      .where(eq(orders.id, id))
      .returning();

    return NextResponse.json(updatedOrder[0]);
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: 'Failed to update order' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');

    if (!id) return NextResponse.json({ error: 'Order ID is required' }, { status: 400 });

    const deletedOrder = await db.delete(orders).where(eq(orders.id, Number(id))).returning();
    await db.delete(order_items).where(eq(order_items.order_id, Number(id)));

    return NextResponse.json(deletedOrder[0]);
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: 'Failed to delete order' }, { status: 500 });
  }
}
