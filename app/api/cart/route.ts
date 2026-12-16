// app/api/cart/route.ts
import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { carts } from "@/db/schema/cart";
import { products } from "@/db/schema/products";
import { eq, and } from "drizzle-orm";

function getUserId(request: NextRequest): number {
  const userId = request.headers.get("x-user-id");
  return userId ? parseInt(userId) : 1;
}

export async function GET(request: NextRequest) {
  try {
    const userId = getUserId(request);

    const cartItems = await db
      .select({
        id: carts.id,
        product_id: carts.product_id,
        quantity: carts.quantity,
        created_at: carts.created_at,
        updated_at: carts.updated_at,
        product_name: products.name,
        product_price: products.price,
        product_image: products.image_url,
        product_description: products.description,
      })
      .from(carts)
      .leftJoin(products, eq(carts.product_id, products.id))
      .where(eq(carts.user_id, userId));

    return NextResponse.json(cartItems);
  } catch (error) {
    console.error("Error fetching cart:", error);
    return NextResponse.json(
      { error: "Failed to fetch cart" },
      { status: 500 }
    );
  }
}


export async function POST(request: NextRequest) {
  try {
    const userId = getUserId(request);
    const body = await request.json();
    const { product_id, quantity = 1 } = body;

    if (!product_id) {
      return NextResponse.json(
        { error: "product_id is required" },
        { status: 400 }
      );
    }

    const existingItem = await db
      .select()
      .from(carts)
      .where(and(eq(carts.user_id, userId), eq(carts.product_id, product_id)))
      .limit(1);

    if (existingItem.length > 0) {
      const newQuantity = existingItem[0].quantity + quantity;
      const updated = await db
        .update(carts)
        .set({
          quantity: newQuantity,
          updated_at: new Date(),
        })
        .where(eq(carts.id, existingItem[0].id))
        .returning();

      return NextResponse.json({
        success: true,
        message: "Cart updated",
        cart: updated[0],
      });
    } else {
      // Insert new item
      const inserted = await db
        .insert(carts)
        .values({
          user_id: userId,
          product_id,
          quantity,
        })
        .returning();

      return NextResponse.json({
        success: true,
        message: "Item added to cart",
        cart: inserted[0],
      });
    }
  } catch (error) {
    console.error("Error adding to cart:", error);
    return NextResponse.json(
      { error: "Failed to add item to cart" },
      { status: 500 }
    );
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const userId = getUserId(request);
    const body = await request.json();
    const { cart_id, quantity } = body;

    if (!cart_id || quantity === undefined) {
      return NextResponse.json(
        { error: "cart_id and quantity are required" },
        { status: 400 }
      );
    }

    if (quantity <= 0) {
      return NextResponse.json(
        { error: "Quantity must be greater than 0" },
        { status: 400 }
      );
    }

    const cartItem = await db
      .select()
      .from(carts)
      .where(and(eq(carts.id, cart_id), eq(carts.user_id, userId)))
      .limit(1);

    if (cartItem.length === 0) {
      return NextResponse.json({ error: "Cart item not found" }, { status: 404 });
    }

    const updated = await db
      .update(carts)
      .set({
        quantity,
        updated_at: new Date(),
      })
      .where(eq(carts.id, cart_id))
      .returning();

    return NextResponse.json({
      success: true,
      message: "Cart updated",
      cart: updated[0],
    });
  } catch (error) {
    console.error("Error updating cart:", error);
    return NextResponse.json(
      { error: "Failed to update cart" },
      { status: 500 }
    );
  }
}

// DELETE - Remove item from cart
export async function DELETE(request: NextRequest) {
  try {
    const userId = getUserId(request);
    const { searchParams } = new URL(request.url);
    const cart_id = searchParams.get("cart_id");

    if (!cart_id) {
      return NextResponse.json(
        { error: "cart_id is required" },
        { status: 400 }
      );
    }

    const cartItem = await db
      .select()
      .from(carts)
      .where(and(eq(carts.id, parseInt(cart_id)), eq(carts.user_id, userId)))
      .limit(1);

    if (cartItem.length === 0) {
      return NextResponse.json({ error: "Cart item not found" }, { status: 404 });
    }

    await db.delete(carts).where(eq(carts.id, parseInt(cart_id)));

    return NextResponse.json({
      success: true,
      message: "Item removed from cart",
    });
  } catch (error) {
    console.error("Error removing from cart:", error);
    return NextResponse.json(
      { error: "Failed to remove item from cart" },
      { status: 500 }
    );
  }
}
