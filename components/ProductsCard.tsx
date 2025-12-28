"use client";

import { useCart } from "@/context/cartContext";
import { Loader2 } from "lucide-react";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";

export default function ProductsCard() {
  const [categories, setCategories] = useState<any[]>([]);
  const [activeCategory, setActiveCategory] = useState<number | null>(null);
  const { state, dispatch } = useCart();
  const [productsByCategory, setProductsByCategory] = useState<{
    [key: number]: any[];
  }>({});
  const categoryRefs = useRef<{ [key: number]: HTMLElement | null }>({});

  // Fetch categories
  useEffect(() => {
    fetch("/api/categories")
      .then((res) => res.json())
      .then((data) => {
        setCategories(data);
        if (data.length) setActiveCategory(data[0].id);
      });
  }, []);

  const addToCart = async (productId: number) => {
    const res = await fetch("/api/cart", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-user-id": "1" },
      body: JSON.stringify({ product_id: productId, quantity: 1 }),
    });
    const data = await res.json();
    if (data.success) {
      dispatch({
        type: "ADD_ITEM",
        payload: { id: Date.now(), product_id: productId, quantity: 1 },
      });
    }
  };

  const updateCart = async (cartId: number, quantity: number) => {
    const res = await fetch("/api/cart", {
      method: "PATCH",
      headers: { "Content-Type": "application/json", "x-user-id": "1" },
      body: JSON.stringify({ cart_id: cartId, quantity }),
    });
    if (res.ok) {
      dispatch({
        type: "UPDATE_ITEM",
        payload: { id: cartId, product_id: cartId, quantity },
      });
    }
  };

  const removeFromCart = async (cartId: number) => {
    const res = await fetch(`/api/cart?cart_id=${cartId}`, {
      method: "DELETE",
      headers: { "x-user-id": "1" },
    });
    if (res.ok) dispatch({ type: "REMOVE_ITEM", payload: cartId });
  };

  // Lazy fetch products for a specific category
  const fetchProducts = async (categoryId: number) => {
    if (productsByCategory[categoryId]) return; // Already fetched

    const res = await fetch(`/api/products?category=${categoryId}`);
    const data = await res.json();
    setProductsByCategory((prev) => ({ ...prev, [categoryId]: data }));
  };

  // Scroll handler to update active category and fetch products
  useEffect(() => {
    const handleScroll = () => {
      for (const cat of categories) {
        const el = categoryRefs.current[cat.id];
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= 100) {
          if (activeCategory !== cat.id) setActiveCategory(cat.id);
          fetchProducts(cat.id); // Lazy load products for this category
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [categories, activeCategory]);

  const handleCategoryClick = (catId: number) => {
    setActiveCategory(catId);
    fetchProducts(catId); // Lazy load products
    const section = categoryRefs.current[catId];
    section?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="pb-10">
      {/* Categories carousel */}
      <div className="bottom-0 left-0 right-0 bg-[#EA002A] backdrop-blur-md shadow-xl sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 py-2">
          <div className="flex overflow-x-auto scrollbar-hide gap-3 md:gap-6 snap-x snap-mandatory">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => handleCategoryClick(cat.id)}
                className={`
                  flex items-center gap-2 px-5 py-2 rounded-sm font-medium text-sm md:text-base
                  whitespace-nowrap snap-center transition-all duration-300
                  ${
                    activeCategory === cat.id
                      ? "bg-white text-[#EA002A] scale-105 cursor-pointer"
                      : "text-white hover:text-[#EA002A] hover:bg-white cursor-pointer"
                  }
                `}
              >
                <span className="font-semibold">{cat.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Products by category */}
      <div className="max-w-7xl mx-auto px-4 mt-6">
        {categories.map((cat) => (
          <section
            key={cat.id}
            id={`category-${cat.id}`}
            ref={(el) => {
              categoryRefs.current[cat.id] = el;
            }}
            className="my-10"
          >
            <h2 className="relative inline-block text-2xl font-bold mb-4 capitalize text-black">
              {cat.name}
              <span className="absolute left-0 bottom-0 h-[4px] w-1/2 bg-red-600"></span>
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mx-10">
              {productsByCategory[cat.id]?.length ? (
                productsByCategory[cat.id].map((product) => (
                  <div
                    key={product.id}
                    className="hover:border-2 border-gray-600 p-2 rounded-md shadow-xl/20 cursor-pointer hover:border-red-600 relative pb-8 mb-6"
                  >
                    <div className="relative w-full h-40 my-16">
                      <Image
                        src={product.image_url}
                        alt={product.name}
                        fill
                        className="object-cover rounded-md "
                        priority
                      />
                    </div>
                    <h3 className="font-semibold mt-2">{product.name}</h3>
                    <h4 className="line-clamp-2 py-1">{product.description}</h4>
                    <p className="text-[#EA002A] font-bold py-4">
                      Rs&nbsp;{product.price}
                    </p>

                    {/* Add to Cart Button - Half inside, half outside */}
                    <div className="pl-4">
                      <button
                        className="absolute left-1/4 -translate-x-1/4 -bottom-5 w-[calc(100%-32px)] cursor-pointer bg-[#EA002A] text-white font-bold py-2 px-6 rounded-lg hover:bg-red-700 transition-colors duration-200 flex items-center justify-center gap-2 uppercase text-sm shadow-lg z-10"
                        onClick={() => addToCart(product.id)}
                      >
                        <span className="text-xl">+</span>
                        Add to Bucket
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="flex justify-center items-center">
                  <Loader2 className="text-red-700 animate-spin items-center" />
                </div>
              )}
            </div>
          </section>
        ))}
      </div>

      {/* Hide scrollbar */}
      <style jsx>{`
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
}
