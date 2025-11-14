'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';

type User = {
  id: number;
  name?: string;
  email: string;
  role: string;
};

export default function EditUserPage() {
  const params = useParams();
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [name, setName] = useState('');
  const [role, setRole] = useState('');

  useEffect(() => {
    async function fetchUser() {
      const res = await fetch(`/api/users/${params.id}`);
      const data = await res.json();
      setUser(data);
      setName(data.name || '');
      setRole(data.role);
    }
    fetchUser();
  }, [params.id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await fetch(`/api/users/${params.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, role }),
      });
      router.push('/admin/users');
    } catch (err) {
      console.error(err);
    }
  };

  if (!user) return <p>Loading user...</p>;

  return (
    <div className="p-6 max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-4">Edit User</h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border p-2"
        />
        <input
          type="text"
          placeholder="Role"
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="border p-2"
        />
        <button type="submit" className="bg-[#EA002A] text-white px-4 py-2 rounded">
          Save Changes
        </button>
      </form>
    </div>
  );
}
