"use client";

import { useCart } from "@/context/cartContext";
import { useToast } from "@/context/toastContext";
import { Loader2, Heart, X } from "lucide-react";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";

export default function ProductsCard() {
  const [categories, setCategories] = useState<any[]>([]);
  const [activeCategory, setActiveCategory] = useState<number | null>(null);
  const { state, dispatch } = useCart();
  const { showToast } = useToast();
  const [favorites, setFavorites] = useState<Set<number>>(new Set());
  const [productsByCategory, setProductsByCategory] = useState<{
    [key: number]: any[];
  }>({});
  const categoryRefs = useRef<{ [key: number]: HTMLElement | null }>({});

  // Load favorites from localStorage
  useEffect(() => {
    const stored = localStorage.getItem("favorites");
    if (stored) setFavorites(new Set(JSON.parse(stored)));
  }, []);

  // Fetch categories and pre-fetch first few products
  useEffect(() => {
    const init = async () => {
      const res = await fetch("/api/categories");
      const data = await res.json();
      setCategories(data);
      if (data.length) {
        setActiveCategory(data[0].id);
        
        // Pre-fetch first 3 categories for instant view
        const toPrefetch = data.slice(0, 3);
        await Promise.all(toPrefetch.map((cat: any) => fetchProducts(cat.id)));
      }
    };
    init();
  }, []);

  const toggleFavorite = (productId: number) => {
    const isRemoving = favorites.has(productId);
    
    setFavorites((prev) => {
      const newFavorites = new Set(prev);
      if (isRemoving) {
        newFavorites.delete(productId);
      } else {
        newFavorites.add(productId);
      }
      localStorage.setItem("favorites", JSON.stringify([...newFavorites]));
      return newFavorites;
    });

    if (isRemoving) {
      showToast("Removed from favorites", "info");
    } else {
      showToast("Added to favorites ", "success");
    }
  };

  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [availableModifiers, setAvailableModifiers] = useState<any[]>([]);
  const [selections, setSelections] = useState<{ [groupId: number]: number[] }>({});
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isFetchingModifiers, setIsFetchingModifiers] = useState(false);

  const openCustomization = async (product: any) => {
    setIsFetchingModifiers(true);
    setSelectedProduct(product);
    try {
      const res = await fetch(`/api/products/${product.id}/modifiers`);
      const data = await res.json();
      
      if (data && data.length > 0) {
        setAvailableModifiers(data);
        // Initialize selections with default values if any
        setSelections({});
        setIsModalOpen(true);
      } else {
        // No modifiers, just add to cart immediately
        await addToBucket(product, []);
      }
    } catch (error) {
      console.error("Error fetching modifiers:", error);
      await addToBucket(product, []);
    } finally {
      setIsFetchingModifiers(false);
    }
  };

  const addToBucket = async (product: any, selectedModifiers: any[]) => {
    try {
      const modifierIds = selectedModifiers.map(m => m.id);
      const res = await fetch("/api/cart", {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-user-id": "1" },
        body: JSON.stringify({ 
          product_id: product.id, 
          quantity: 1,
          modifiers: modifierIds // Need to update cart API if we want to save these
        }),
      });
      const data = await res.json();
      if (data.success) {
        // Calculate total price with modifiers
        const modifiersTotal = selectedModifiers.reduce((acc, m) => acc + parseFloat(m.price_modifier), 0);
        const totalPrice = parseFloat(product.price) + modifiersTotal;

        dispatch({
          type: "ADD_ITEM",
          payload: {
            id: data.cart.id,
            product_id: product.id,
            quantity: 1,
            name: product.name + (selectedModifiers.length > 0 ? " (Customized)" : ""),
            price: totalPrice,
            image_url: product.image_url,
          },
        });
        showToast(`${product.name} added to bucket! 🍔`, "success");
        setIsModalOpen(false);
      }
    } catch (error) {
      console.error("Error adding to cart:", error);
      showToast("Failed to add to cart", "error");
    }
  };

  const handleModifierToggle = (groupId: number, modifierId: number, maxSelection: number) => {
    setSelections(prev => {
      const current = prev[groupId] || [];
      if (current.includes(modifierId)) {
        return { ...prev, [groupId]: current.filter(id => id !== modifierId) };
      }
      
      if (maxSelection === 1) {
        return { ...prev, [groupId]: [modifierId] };
      }
      
      if (current.length < maxSelection) {
        return { ...prev, [groupId]: [...current, modifierId] };
      }
      
      return prev;
    });
  };

  const confirmCustomization = () => {
    const selectedMods: any[] = [];
    availableModifiers.forEach(group => {
      const groupSelections = selections[group.id] || [];
      groupSelections.forEach(modId => {
        const mod = group.modifiers.find((m: any) => m.id === modId);
        if (mod) selectedMods.push(mod);
      });
    });
    
    addToBucket(selectedProduct, selectedMods);
  };


  // Lazy fetch products for a specific category
  const fetchProducts = async (categoryId: number) => {
    if (productsByCategory[categoryId]) return;

    const res = await fetch(`/api/products?category=${categoryId}`);
    const data = await res.json();
    setProductsByCategory((prev) => ({ ...prev, [categoryId]: data }));
  };

  // Scroll handler to update active category and fetch products
  useEffect(() => {
    const handleScroll = () => {
      // Find the last section that has its top above the threshold
      let currentActiveId = activeCategory;
      const threshold = 120; // Enough space for the sticky header

      for (const cat of categories) {
        const el = categoryRefs.current[cat.id];
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= threshold) {
          currentActiveId = cat.id;
        }
      }

      if (currentActiveId !== activeCategory) {
        setActiveCategory(currentActiveId);
        if (currentActiveId !== null) {
          fetchProducts(currentActiveId);
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [categories, activeCategory]);

  const handleCategoryClick = (catId: number) => {
    setActiveCategory(catId);
    fetchProducts(catId);
    const section = categoryRefs.current[catId];
    section?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="pb-10">
      {/* Categories carousel */}
      <div className="left-0 right-0 bg-[#EA002A] backdrop-blur-md shadow-xl sticky top-0 z-30">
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
            className="my-10 scroll-mt-20 md:scroll-mt-24"
          >
            <h2 className="relative inline-block text-2xl font-bold mb-4 capitalize text-black">
              {cat.name}
              <span className="absolute left-0 bottom-0 h-[4px] w-1/2 bg-red-600"></span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {productsByCategory[cat.id]?.length ? (
                productsByCategory[cat.id].map((product) => (
                  <div
                    key={product.id}
                    className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group relative"
                  >
                    {/* Heart Icon */}
                    <button
                      onClick={() => toggleFavorite(product.id)}
                      className="absolute top-4 right-4 z-10 bg-white rounded-full p-2 shadow-md hover:scale-110 transition-transform"
                    >
                      <Heart
                        className={`w-6 h-6 ${
                          favorites.has(product.id)
                            ? "fill-red-500 text-red-500"
                            : "text-gray-400"
                        }`}
                      />
                    </button>

                    {/* Product Image */}
                    <div className="relative w-full h-56 bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center overflow-hidden">
                      <Image
                        src={product.image_url}
                        alt={product.name}
                        fill
                        className="object-contain p-4 group-hover:scale-110 transition-transform duration-300"
                        priority
                      />
                    </div>

                    {/* Product Details */}
                    <div className="p-5">
                      <h3 className="font-bold text-lg mb-2 text-gray-800 line-clamp-1">
                        {product.name}
                      </h3>
                      <p className="text-sm text-gray-600 line-clamp-2 mb-3 min-h-[40px]">
                        {product.description}
                      </p>

                      {/* Price */}
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-2xl font-bold text-[#EA002A]">
                          Rs {product.price}
                        </span>
                      </div>

                      <button
                        className="w-full bg-[#EA002A] text-white font-bold py-3 px-6 rounded-lg hover:bg-red-700 active:scale-95 transition-all duration-200 flex items-center justify-center gap-2 uppercase text-sm shadow-md disabled:opacity-50"
                        onClick={() => openCustomization(product)}
                        disabled={isFetchingModifiers && selectedProduct?.id === product.id}
                      >
                        {isFetchingModifiers && selectedProduct?.id === product.id ? (
                          <Loader2 className="w-5 h-5 animate-spin" />
                        ) : (
                          <span className="text-xl">+</span>
                        )}
                        Add to Bucket
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="flex justify-center items-center col-span-full">
                  <Loader2 className="text-red-700 animate-spin w-12 h-12" />
                </div>
              )}
            </div>
          </section>
        ))}
      </div>

      {/* Customization Modal */}
      {isModalOpen && selectedProduct && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200">
            {/* Modal Header */}
            <div className="bg-[#EA002A] p-6 text-white relative">
              <button 
                onClick={() => setIsModalOpen(false)}
                className="absolute top-4 right-4 text-white/80 hover:text-white hover:bg-white/10 p-2 rounded-full transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
              <h2 className="text-2xl font-bold mb-1">Customize Your {selectedProduct.name}</h2>
              <p className="text-white/80 text-sm">Personalize it just the way you like!</p>
            </div>

            {/* Modal Body */}
            <div className="p-6 max-h-[60vh] overflow-y-auto custom-scrollbar">
              {availableModifiers.map((group) => (
                <div key={group.id} className="mb-8 last:mb-0">
                  <div className="flex justify-between items-end mb-4 border-b border-gray-100 pb-2">
                    <div>
                      <h3 className="font-bold text-lg text-gray-800">{group.name}</h3>
                      {group.description && <p className="text-sm text-gray-500">{group.description}</p>}
                    </div>
                    <div className="text-xs font-semibold px-2 py-1 bg-gray-100 rounded text-gray-600 uppercase">
                      {group.is_required ? "Required" : "Optional"}
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    {group.modifiers.map((mod: any) => {
                      const isSelected = (selections[group.id] || []).includes(mod.id);
                      return (
                        <div 
                          key={mod.id}
                          onClick={() => handleModifierToggle(group.id, mod.id, group.max_selection)}
                          className={`
                            flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition-all
                            ${isSelected 
                              ? "border-[#EA002A] bg-red-50 ring-1 ring-[#EA002A]/20" 
                              : "border-gray-100 hover:border-gray-200 bg-white"
                            }
                          `}
                        >
                          <div className="flex items-center gap-3">
                            <div className={`
                              w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors
                              ${isSelected ? "border-[#EA002A] bg-[#EA002A]" : "border-gray-300"}
                            `}>
                              {isSelected && <div className="w-2 h-2 bg-white rounded-full" />}
                            </div>
                            <span className={`font-medium ${isSelected ? "text-[#EA002A]" : "text-gray-700"}`}>
                              {mod.name}
                            </span>
                          </div>
                          {parseFloat(mod.price_modifier) > 0 && (
                            <span className="text-sm font-bold text-gray-600">
                              + Rs {mod.price_modifier}
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            {/* Modal Footer */}
            <div className="p-6 bg-gray-50 border-t border-gray-100 flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-500 uppercase font-bold mb-1">Total Price</p>
                <p className="text-2xl font-black text-[#EA002A]">
                  Rs {(
                    parseFloat(selectedProduct.price) + 
                    availableModifiers.reduce((acc, group) => {
                      const groupSels = selections[group.id] || [];
                      return acc + groupSels.reduce((sum, modId) => {
                        const m = group.modifiers.find((mod: any) => mod.id === modId);
                        return sum + (m ? parseFloat(m.price_modifier) : 0);
                      }, 0);
                    }, 0)
                  ).toFixed(2)}
                </p>
              </div>
              <button
                onClick={confirmCustomization}
                className="bg-[#EA002A] text-white px-8 py-4 rounded-xl font-bold shadow-lg shadow-red-200 hover:bg-red-700 active:scale-95 transition-all uppercase tracking-wider"
              >
                Add to Bucket
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Hide scrollbar */}
      <style jsx>{`
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #f1f1f1;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #dbdbdb;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #EA002A;
        }
      `}</style>
    </div>
  );
}
