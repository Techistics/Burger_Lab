// components/CartSidebar.tsx
"use client";

import { useCart } from "@/context/cartContext";
import Image from "next/image";
import { X } from "lucide-react";

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CartSidebar({ isOpen, onClose }: CartSidebarProps) {
  const { state, dispatch } = useCart();

  // Total price
  const total = state.items.reduce((sum, item) => sum + (item.price || 0) * item.quantity, 0);

  const handleQuantityChange = (id: number, quantity: number) => {
    if (quantity <= 0) dispatch({ type: "REMOVE_ITEM", payload: id });
    else dispatch({ type: "UPDATE_ITEM", payload: { ...state.items.find(i => i.id === id)!, quantity } });
  };

  return (
    <div
      className={`fixed top-0 right-0 h-full w-96 bg-white shadow-xl transform transition-transform ${
        isOpen ? "translate-x-0" : "translate-x-full"
      } z-50 flex flex-col`}
    >
      {/* Header */}
      <div className="flex justify-between items-center p-4 border-b">
        <h2 className="text-lg font-semibold">Your Cart</h2>
        <button onClick={onClose}>
          <X  className='cursor-pointer' size={24} />
        </button>
      </div>

      {/* Cart Items */}
      <div className="flex-1 overflow-y-auto p-4">
        {state.items.length === 0 ? (
          <p className="text-center text-gray-500 mt-10">Your cart is empty.</p>
        ) : (
          state.items.map(item => (
            <div key={item.id} className="flex gap-4 items-center mb-4 border-b pb-2">
              {/* Product Image */}
              <div className="w-16 h-16 relative">
                {item.image_url && (
                  <Image src={item.image_url} alt={item.name || "Product Image"} fill className="object-cover rounded" />
                )}
              </div>

              {/* Product Details */}
              <div className="flex-1">
                <p className="font-semibold">{item.name}</p>
                <p className="text-gray-600">Rs {item.price} each</p>
                <p className="text-gray-800 font-bold">
                  Line Total: Rs {(item.price || 0) * item.quantity}
                </p>

                {/* Quantity Controls */}
                <div className="flex items-center gap-2 mt-1">
                  <button
                    onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                    className="px-2 py-1 bg-gray-200 rounded"
                  >
                    -
                  </button>
                  <span>{item.quantity}</span>
                  <button
                    onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                    className="px-2 py-1 bg-gray-200 rounded"
                  >
                    +
                  </button>
                  <button
                    onClick={() => dispatch({ type: "REMOVE_ITEM", payload: item.id })}
                    className="text-gray-500 ml-2 hover:text-red-600"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Total & Checkout */}
      {state.items.length > 0 && (
        <div className="p-4 border-t">
          <p className="font-semibold text-lg mb-4 text-right">Total: Rs {total}</p>
          <button
            onClick={() => alert("Checkout functionality coming soon!")}
            className="w-full bg-red-600 text-white py-2 rounded font-semibold hover:bg-red-800"
          >
            Checkout
          </button>
        </div>
      )}
    </div>
  );
}
