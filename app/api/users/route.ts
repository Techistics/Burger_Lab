// app/api/users/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { users } from '@/db/schema/users';
import { eq } from 'drizzle-orm';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');

    if (id) {
      const user = await db.select().from(users).where(eq(users.id, Number(id)));
      if (!user.length) return NextResponse.json({ error: 'User not found' }, { status: 404 });
      return NextResponse.json(user[0]);
    }

    const allUsers = await db.select().from(users);
    return NextResponse.json(allUsers);
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: 'Failed to fetch users' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const { name, email, password_hash, role } = await req.json();

    if (!email || !password_hash) {
      return NextResponse.json({ error: 'Email and password are required' }, { status: 400 });
    }

    const newUser = await db.insert(users).values({
      name,
      email,
      password_hash,
      role: role || 'user',
    }).returning();

    return NextResponse.json(newUser[0]);
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: 'Failed to create user' }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const { id, name, email, password_hash, role } = await req.json();

    if (!id) return NextResponse.json({ error: 'User ID is required' }, { status: 400 });

    const updatedUser = await db.update(users)
      .set({ name, email, password_hash, role })
      .where(eq(users.id, id))
      .returning();

    return NextResponse.json(updatedUser[0]);
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: 'Failed to update user' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');

    if (!id) return NextResponse.json({ error: 'User ID is required' }, { status: 400 });

    const deletedUser = await db.delete(users).where(eq(users.id, Number(id))).returning();
    return NextResponse.json(deletedUser[0]);
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: 'Failed to delete user' }, { status: 500 });
  }
}
