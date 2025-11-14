// app/api/orders/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { orders } from '@/db/schema/orders';
import { order_items } from '@/db/schema/order_items';
import { eq } from 'drizzle-orm';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');

    if (id) {
      const order = await db.select().from(orders).where(eq(orders.id, Number(id)));
      if (!order.length) return NextResponse.json({ error: 'Order not found' }, { status: 404 });

      const items = await db.select().from(order_items).where(eq(order_items.order_id, Number(id)));
      return NextResponse.json({ ...order[0], items });
    }

    const allOrders = await db.select().from(orders);
    return NextResponse.json(allOrders);
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: 'Failed to fetch orders' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const { user_id, delivery_address, items } = await req.json();

    if (!user_id || !items?.length) {
      return NextResponse.json({ error: 'User ID and items are required' }, { status: 400 });
    }

    // Calculate total_amount
    const total_amount = items.reduce((sum: number, item: any) => sum + item.price * item.quantity, 0);

    // Create order
    const newOrder = await db.insert(orders).values({
      user_id,
      delivery_address,
      total_amount,
    }).returning();

    const orderId = newOrder[0].id;

    // Insert order items
    const orderItemsData = items.map((item: any) => ({
      order_id: orderId,
      product_id: item.product_id,
      quantity: item.quantity,
      price: item.price,
    }));

    await db.insert(order_items).values(orderItemsData);

    return NextResponse.json({ ...newOrder[0], items: orderItemsData });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: 'Failed to create order' }, { status: 500 });
  }
}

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
