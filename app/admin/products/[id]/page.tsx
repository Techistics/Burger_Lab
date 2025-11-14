  'use client';

  import { useState, useEffect } from 'react';
  import { useRouter, useParams } from 'next/navigation';

  type Category = { id: number; name: string };
  type Product = {
    id: number;
    name: string;
    slug: string;
    description?: string;
    price: number;
    stock?: number;
    image_url?: string;
    is_featured: boolean;
    is_hot_selling: boolean;
    is_night_deal: boolean;
    categories: Category[];
  };

  export default function EditProduct() {
    const router = useRouter();
    const { id } = useParams();

    const [product, setProduct] = useState<Product | null>(null);
    const [categories, setCategories] = useState<Category[]>([]);
    const [selectedCategories, setSelectedCategories] = useState<number[]>([]);

    const [name, setName] = useState('');
    const [slug, setSlug] = useState('');
    const [description, setDescription] = useState('');
    const [price, setPrice] = useState(0);
    const [stock, setStock] = useState(0);
    const [imageUrl, setImageUrl] = useState('');
    const [isFeatured, setIsFeatured] = useState(false);
    const [isHotSelling, setIsHotSelling] = useState(false);
    const [isNightDeal, setIsNightDeal] = useState(false);

    useEffect(() => {
      async function fetchData() {
        try {
          // Fetch product
          const resProd = await fetch(`/api/products/${id}`);
          const prodData: Product = await resProd.json();
          setProduct(prodData);

          // Prefill fields
          setName(prodData.name);
          setSlug(prodData.slug);
          setDescription(prodData.description || '');
          setPrice(Number(prodData.price));
          setStock(prodData.stock || 0);
          setImageUrl(prodData.image_url || '');
          setIsFeatured(prodData.is_featured);
          setIsHotSelling(prodData.is_hot_selling);
          setIsNightDeal(prodData.is_night_deal);
          setSelectedCategories(prodData.categories.map((c) => c.id));

          // Fetch all categories
          const resCat = await fetch('/api/categories');
          const catData: Category[] = await resCat.json();
          setCategories(catData);
        } catch (err) {
          console.error(err);
        }
      }
      fetchData();
    }, [id]);

    const toggleCategory = (catId: number) => {
      if (selectedCategories.includes(catId)) {
        setSelectedCategories(selectedCategories.filter((c) => c !== catId));
      } else {
        setSelectedCategories([...selectedCategories, catId]);
      }
    };

    const handleSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      try {
        await fetch(`/api/products/${id}`, {
          method: 'PUT',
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
            categories: selectedCategories,
          }),
        });
        router.push('/admin/products');
      } catch (err) {
        console.error(err);
      }
    };

    if (!product) return <p>Loading product...</p>;

    return (
      <div className="p-6 max-w-lg mx-auto">
        <h1 className="text-2xl font-bold mb-4">Edit Product</h1>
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
            Update Product
          </button>
        </form>
      </div>
    );
  }
