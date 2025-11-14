'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

type Order = {
  id: number;
  user_id: number;
  total_amount: number;
  status: string;
  delivery_address?: string;
  created_at: string;
};

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchOrders() {
      const res = await fetch('/api/orders');
      const data = await res.json();
      setOrders(data);
      setLoading(false);
    }
    fetchOrders();
  }, []);

  if (loading) return <p>Loading orders...</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Orders</h1>
      <table className="w-full border">
        <thead>
          <tr className="bg-gray-200">
            <th className="p-2 border">ID</th>
            <th className="p-2 border">User ID</th>
            <th className="p-2 border">Total Amount</th>
            <th className="p-2 border">Status</th>
            <th className="p-2 border">Address</th>
            <th className="p-2 border">Created At</th>
            <th className="p-2 border">Actions</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((o) => (
            <tr key={o.id}>
              <td className="p-2 border">{o.id}</td>
              <td className="p-2 border">{o.user_id}</td>
              <td className="p-2 border">${o.total_amount}</td>
              <td className="p-2 border">{o.status}</td>
              <td className="p-2 border">{o.delivery_address}</td>
              <td className="p-2 border">{new Date(o.created_at).toLocaleString()}</td>
              <td className="p-2 border">
                <Link href={`/admin/orders/${o.id}`}>
                  <button className="bg-blue-500 text-white px-2 py-1 rounded">View</button>
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
