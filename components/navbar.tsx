"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import { MapPin, Clock, ShoppingBasket } from "lucide-react";
import { useCart } from "@/context/cartContext";
import CartSidebar from "./Sidebar";

export default function Navbar() {
  const [location, setLocation] = useState("Samnabad, Lahore");
  const [eta, setEta] = useState("60 min");
  const { state, dispatch } = useCart();
  const [isCartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    fetch("/api/cart", { headers: { "x-user-id": "1" } })
      .then(res => res.json())
      .then(data => dispatch({ type: "SET_CART", payload: data }));
  }, []);

  return (
    <nav className=" bg-white px-6 py-7 flex items-center justify-between">
      {/* LEFT SECTION — Logo + Location Info */}
      <div className="flex items-center gap-4">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <Image src="/burger.png" alt="Burger Labs" width={40} height={40} />
          <span className="font-bold text-lg text-gray-800">Burger Labs</span>
        </div>

        {/* Delivery Info */}
        <div className="hidden sm:flex items-center gap-2 text-sm text-gray-700 border-l pl-4">
          <MapPin className="w-4 h-4 text-red-500" />
          <span>Deliver to</span>
          <button
            onClick={() => {
              const newLoc = prompt("Enter your delivery location:", location);
              if (newLoc) setLocation(newLoc);
            }}
            className="font-semibold text-red-600 underline cursor-pointer hover:underline"
          >
            {location}
          </button>
          <span className="text-gray-400">~</span>
          <Clock className="w-4 h-4 text-gray-500" />
          <span className="text-gray-500">{eta}</span>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative cursor-pointer" onClick={() => setCartOpen(true)}>
          <Image src="/chicken-bucket.png" alt="Cart" width={40} height={40} />
          {state.items.length > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
              {state.items.length}
            </span>
          )}
        </div>
        <button className="bg-[#EA002A] text-white font-semibold px-4 py-2 rounded-sm shadow-md hover:bg-[#c70022] transition">
          LOGIN
        </button>
      </div>

      <CartSidebar isOpen={isCartOpen} onClose={() => setCartOpen(false)} />
    </nav>
  );
}
