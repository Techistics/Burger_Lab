"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import { MapPin, Clock, ChevronDown, User } from "lucide-react";
import { useCart } from "@/context/cartContext";
import CartDrawer from "./CartDrawer";
import { SignedIn, SignedOut, SignInButton, UserButton } from "@clerk/nextjs";
import LocationPicker from "./LocationPicker";

export default function Navbar() {
  const { state, dispatch } = useCart();
  const [isCartOpen, setCartOpen] = useState(false);
  const [isLocationModalOpen, setLocationModalOpen] = useState(false);

  useEffect(() => {
    fetch("/api/cart", { headers: { "x-user-id": "1" } })
      .then(res => res.json())
      .then(data => dispatch({ type: "SET_CART", payload: data }));
  }, [dispatch]);

  const handleLocationConfirm = (address: string, lat: number, lng: number) => {
    dispatch({
      type: "SET_LOCATION",
      payload: { address, lat, lng }
    });
    setLocationModalOpen(false);
  };

  return (
    <nav className="bg-white px-6 md:px-10 py-5 flex items-center justify-between sticky top-0 z-50 shadow-sm">
      {/* LEFT SECTION — Logo + Location Info */}
      <div className="flex items-center gap-8">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <Image src="/burger.png" alt="Burger Labs" width={40} height={40} />
          <span className="font-bold text-lg text-gray-800">Burger Labs</span>
        </div>

        {/* Delivery Info */}
        <div className="hidden md:flex items-center gap-3 py-2 px-4 bg-gray-50 rounded-full border border-gray-100 hover:bg-gray-100 transition-colors cursor-pointer group"
             onClick={() => setLocationModalOpen(true)}>
          <div className="bg-white p-1.5 rounded-full shadow-sm">
            <MapPin className="w-4 h-4 text-[#EA002A]" />
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] font-black uppercase text-[#EA002A] leading-none mb-1">Deliver to</span>
            <div className="flex items-center gap-1">
              <span className="font-bold text-sm text-gray-800 max-w-[150px] truncate">
                {state.location?.address || "Set Location"}
              </span>
              <ChevronDown className="w-4 h-4 text-gray-400 group-hover:text-[#EA002A] transition-colors" />
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT SECTION — Cart + Login */}
      <div className="flex items-center gap-6">
        {/* Experience Info (ETA) */}
        <div className="hidden lg:flex items-center gap-2 bg-gray-50 px-4 py-2 rounded-full border border-gray-100">
          <Clock className="w-4 h-4 text-gray-400" />
          <span className="text-sm font-bold text-gray-600">60-90 min</span>
        </div>

        {/* Cart */}
        <div className="relative group cursor-pointer" onClick={() => setCartOpen(true)}>
          <div className="bg-gray-50 p-3 rounded-full border border-gray-100 group-hover:bg-red-50 group-hover:border-red-100 transition-all">
            <Image src="/chicken-bucket.png" alt="Cart" width={32} height={32} />
          </div>
          {state.items.length > 0 && (
            <span className="absolute -top-1 -right-1 bg-[#EA002A] text-white text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center border-2 border-white shadow-md animate-bounce">
              {state.items.length}
            </span>
          )}
        </div>

        {/* Login / User Button */}
        <SignedOut>
          <SignInButton mode="modal">
            <button className="hidden sm:flex items-center gap-2 bg-[#EA002A] text-white font-black px-6 py-3 rounded-xl shadow-lg shadow-red-200 hover:bg-red-700 active:scale-95 transition-all uppercase tracking-widest text-xs">
              <User className="w-4 h-4" />
              LOGIN
            </button>
          </SignInButton>
        </SignedOut>
        <SignedIn>
          <UserButton afterSignOutUrl="/" />
        </SignedIn>
      </div>

      <CartDrawer isOpen={isCartOpen} onClose={() => setCartOpen(false)} />
      
      {/* Location Modal */}
      {isLocationModalOpen && (
        <LocationPicker 
          onConfirm={handleLocationConfirm}
          onClose={() => setLocationModalOpen(false)}
          initialLat={state.location?.lat}
          initialLng={state.location?.lng}
        />
      )}
    </nav>
  );
}
