'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';

type OrderItem = {
  id: number;
  product_id: number;
  quantity: number;
  price: number;
};

type OrderDetail = {
  id: number;
  user_id: number;
  total_amount: number;
  status: string;
  delivery_address?: string;
  created_at: string;
  items: OrderItem[];
};

export default function OrderDetailPage() {
  const params = useParams();
  const [order, setOrder] = useState<OrderDetail | null>(null);

  useEffect(() => {
    async function fetchOrder() {
      const res = await fetch(`/api/orders/${params.id}`);
      const data = await res.json();
      setOrder(data);
    }
    fetchOrder();
  }, [params.id]);

  if (!order) return <p>Loading order details...</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Order #{order.id}</h1>
      <p><strong>User ID:</strong> {order.user_id}</p>
      <p><strong>Total:</strong> ${order.total_amount}</p>
      <p><strong>Status:</strong> {order.status}</p>
      <p><strong>Address:</strong> {order.delivery_address}</p>
      <p><strong>Created At:</strong> {new Date(order.created_at).toLocaleString()}</p>

      <h2 className="text-xl font-semibold mt-4 mb-2">Items</h2>
      <table className="w-full border">
        <thead>
          <tr className="bg-gray-200">
            <th className="p-2 border">Product ID</th>
            <th className="p-2 border">Quantity</th>
            <th className="p-2 border">Price</th>
          </tr>
        </thead>
        <tbody>
          {order.items.map((item) => (
            <tr key={item.id}>
              <td className="p-2 border">{item.product_id}</td>
              <td className="p-2 border">{item.quantity}</td>
              <td className="p-2 border">${item.price}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
