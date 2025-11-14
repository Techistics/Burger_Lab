'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

type Category = { id: number; name: string };

export default function CreateProduct() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState(0);
  const [stock, setStock] = useState(0);
  const [imageUrl, setImageUrl] = useState('');
  const [isFeatured, setIsFeatured] = useState(false);
  const [isHotSelling, setIsHotSelling] = useState(false);
  const [isNightDeal, setIsNightDeal] = useState(false);
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<number[]>([]);

  useEffect(() => {
    async function fetchCategories() {
      const res = await fetch('/api/categories');
      const data = await res.json();
      setCategories(data);
    }
    fetchCategories();
  }, []);

  const toggleCategory = (id: number) => {
    if (selectedCategories.includes(id)) {
      setSelectedCategories(selectedCategories.filter((c) => c !== id));
    } else {
      setSelectedCategories([...selectedCategories, id]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          slug,
          description,
          price,
          stock,
          image_url: imageUrl,
          is_featured: isFeatured,
          is_hot_selling: isHotSelling,
          is_night_deal: isNightDeal,
          categories: selectedCategories, // send array of category IDs
        }),
      });
      router.push('/admin/products');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="p-6 max-w-lg mx-auto">
      <h1 className="text-2xl font-bold mb-4">Add Product</h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="border p-2"
        />
        <input
          type="text"
          placeholder="Slug"
          value={slug}
          onChange={(e) => setSlug(e.target.value)}
          required
          className="border p-2"
        />
        <input
          type="text"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="border p-2"
        />
        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(Number(e.target.value))}
          required
          className="border p-2"
        />
        <input
          type="number"
          placeholder="Stock"
          value={stock}
          onChange={(e) => setStock(Number(e.target.value))}
          className="border p-2"
        />
        <input
          type="text"
          placeholder="Image URL"
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
          className="border p-2"
        />

        <div className="flex flex-col gap-1">
          <label>
            <input type="checkbox" checked={isFeatured} onChange={() => setIsFeatured(!isFeatured)} />
            Featured
          </label>
          <label>
            <input type="checkbox" checked={isHotSelling} onChange={() => setIsHotSelling(!isHotSelling)} />
            Hot Selling
          </label>
          <label>
            <input type="checkbox" checked={isNightDeal} onChange={() => setIsNightDeal(!isNightDeal)} />
            Night Deal
          </label>
        </div>

        <div className="flex flex-wrap gap-2 mt-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => toggleCategory(cat.id)}
              className={`px-3 py-1 rounded border ${
                selectedCategories.includes(cat.id) ? 'bg-[#EA002A] text-white' : ''
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        <button type="submit" className="bg-[#EA002A] text-white px-4 py-2 rounded mt-2">
          Add Product
        </button>
      </form>
    </div>
  );
}
