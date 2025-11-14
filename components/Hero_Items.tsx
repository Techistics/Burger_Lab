// 'use client';

// import { useState, useEffect } from 'react';

// export default function HeroCarousel() {
//   const [categories, setCategories] = useState<any[]>([]);
//   const [products, setProducts] = useState<any[]>([]);
//   const [activeCategory, setActiveCategory] = useState<number | null>(null);

//   // Fetch categories
//   useEffect(() => {
//     fetch('/api/categories')
//       .then((res) => res.json())
//       .then((data) => {
//         setCategories(data);
//         if (data.length) setActiveCategory(data[0].id);
//       });
//   }, []);

//   // Fetch products
//   useEffect(() => {
//     fetch('/api/products')
//       .then((res) => res.json())
//       .then((data) => setProducts(data));
//   }, []);

//   const handleCategoryClick = (catId: number) => {
//     setActiveCategory(catId);
//     const section = document.getElementById(`category-${catId}`);
//     section?.scrollIntoView({ behavior: 'smooth' });
//   };

//   return (
//     <div className="pb-10">
//       {/* Category Carousel */}
//       <div className="bottom-0 left-0 right-0 bg-[#EA002A] backdrop-blur-md shadow-xl sticky top-0 z-50">
//         <div className="max-w-7xl mx-auto px-4 py-2">
//           <div className="flex overflow-x-auto scrollbar-hide gap-3 md:gap-6 snap-x snap-mandatory">
//             {categories.map((cat) => (
//               <button
//                 key={cat.id}
//                 onClick={() => handleCategoryClick(cat.id)}
//                 className={`
//                   flex items-center gap-2 px-5 py-2 rounded-sm font-medium text-sm md:text-base
//                   whitespace-nowrap snap-center transition-all duration-300
//                   ${activeCategory === cat.id
//                     ? 'bg-white text-[#EA002A] scale-105'
//                     : 'text-white hover:text-[#EA002A] hover:bg-white'
//                   }
//                 `}
//               >
//                 <span className="font-semibold">{cat.name}</span>
//               </button>
//             ))}
//           </div>
//         </div>
//       </div>

//       {/* Category Sections */}
//       <div className="max-w-7xl mx-auto px-4 mt-6">
//         {categories.map((cat) => (
//           <section key={cat.id} id={`category-${cat.id}`} className="my-10">
//             <h2 className="text-2xl font-bold mb-4">{cat.name}</h2>
//             <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//               {products
//                 .filter((p) => p.categories?.includes(cat.id))
//                 .map((product) => (
//                   <div key={product.id} className="border p-2 rounded-lg shadow-sm">
//                     <img src={product.image_url} alt={product.name} className="w-full h-40 object-cover rounded-md" />
//                     <h3 className="mt-2 font-semibold">{product.name}</h3>
//                     <p className="text-gray-700">${product.price}</p>
//                   </div>
//                 ))}
//             </div>
//           </section>
//         ))}
//       </div>

//       {/* Hide scrollbar but keep functionality */}
//       <style jsx>{`
//         .scrollbar-hide {
//           -ms-overflow-style: none;
//           scrollbar-width: none;
//         }
//         .scrollbar-hide::-webkit-scrollbar {
//           display: none;
//         }
//       `}</style>
//     </div>
//   );
// }

'use client';

import { useState, useEffect, useRef } from 'react';

export default function HeroCarousel() {
  const [categories, setCategories] = useState<any[]>([]);
  const [activeCategory, setActiveCategory] = useState<number | null>(null);
  const [productsByCategory, setProductsByCategory] = useState<{ [key: number]: any[] }>({});
  const categoryRefs = useRef<{ [key: number]: HTMLElement | null }>({});

  // Fetch categories
  useEffect(() => {
    fetch('/api/categories')
      .then(res => res.json())
      .then(data => {
        setCategories(data);
        if (data.length) setActiveCategory(data[0].id);
      });
  }, []);

  // Lazy fetch products for a specific category
  const fetchProducts = async (categoryId: number) => {
    if (productsByCategory[categoryId]) return; // Already fetched

    const res = await fetch(`/api/products?category=${categoryId}`);
    const data = await res.json();
    setProductsByCategory(prev => ({ ...prev, [categoryId]: data }));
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

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [categories, activeCategory]);

  const handleCategoryClick = (catId: number) => {
    setActiveCategory(catId);
    fetchProducts(catId); // Lazy load products
    const section = categoryRefs.current[catId];
    section?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="pb-10">
      {/* Categories carousel */}
      <div className="bottom-0 left-0 right-0 bg-[#EA002A] backdrop-blur-md shadow-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-2">
          <div className="flex overflow-x-auto scrollbar-hide gap-3 md:gap-6 snap-x snap-mandatory">
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => handleCategoryClick(cat.id)}
                className={`
                  flex items-center gap-2 px-5 py-2 rounded-sm font-medium text-sm md:text-base
                  whitespace-nowrap snap-center transition-all duration-300
                  ${activeCategory === cat.id
                    ? 'bg-white text-[#EA002A] scale-105'
                    : 'text-white hover:text-[#EA002A] hover:bg-white'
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
        {categories.map(cat => (
          <section
            key={cat.id}
            id={`category-${cat.id}`}
            ref={el => { categoryRefs.current[cat.id] = el; }}
            className="my-10"
          >
            <h2 className="text-2xl font-bold mb-4">{cat.name}</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {productsByCategory[cat.id]?.length ? (
                productsByCategory[cat.id].map(product => (
                  <div key={product.id} className="border p-2 rounded-md shadow-sm">
                    <img
                      src={product.image_url}
                      alt={product.name}
                      className="w-full h-40 object-cover rounded-md"
                    />
                    <h3 className="font-semibold mt-2">{product.name}</h3>
                    <p className="text-[#EA002A] font-bold">${product.price}</p>
                  </div>
                ))
              ) : (
                <p>Loading products...</p>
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
