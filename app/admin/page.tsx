'use client';

import { useEffect, useState } from 'react';

type Counts = {
  categories: number;
  products: number;
  orders: number;
  users: number;
};

export default function AdminDashboard() {
  const [counts, setCounts] = useState<Counts>({
    categories: 0,
    products: 0,
    orders: 0,
    users: 0,
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchCounts() {
      try {
        const [catRes, prodRes, orderRes, userRes] = await Promise.all([
          fetch('/api/categories'),
          fetch('/api/products'),
          fetch('/api/orders'),
          fetch('/api/users'),
        ]);

        const [categories, products, orders, users] = await Promise.all([
          catRes.json(),
          prodRes.json(),
          orderRes.json(),
          userRes.json(),
        ]);

        setCounts({
          categories: categories.length,
          products: products.length,
          orders: orders.length,
          users: users.length,
        });

      } catch (err) {
        console.error('Failed to fetch counts:', err);
      } finally {
        setLoading(false);
      }
    }

    fetchCounts();
  }, []);

  if (loading) return <p>Loading dashboard...</p>;

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-4 border rounded shadow text-center">
          <h2 className="text-xl font-semibold">Categories</h2>
          <p className="text-2xl">{counts.categories}</p>
        </div>
        <div className="p-4 border rounded shadow text-center">
          <h2 className="text-xl font-semibold">Products</h2>
          <p className="text-2xl">{counts.products}</p>
        </div>
        <div className="p-4 border rounded shadow text-center">
          <h2 className="text-xl font-semibold">Orders</h2>
          <p className="text-2xl">{counts.orders}</p>
        </div>
        <div className="p-4 border rounded shadow text-center">
          <h2 className="text-xl font-semibold">Users</h2>
          <p className="text-2xl">{counts.users}</p>
        </div>
      </div>
    </div>
  );
}
