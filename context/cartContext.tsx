// context/CartContext.tsx
"use client";

import { createContext, useContext, useReducer, ReactNode, useEffect } from "react";

interface CartItem {
  id: number;
  product_id: number;
  name?: string;
  price?: number;
  image_url?: string;
  quantity: number;
}

type State = { items: CartItem[] };
type Action =
  | { type: "SET_CART"; payload: CartItem[] }
  | { type: "ADD_ITEM"; payload: CartItem }
  | { type: "UPDATE_ITEM"; payload: CartItem }
  | { type: "REMOVE_ITEM"; payload: number }
  | { type: "CLEAR_CART" };

const CartContext = createContext<{ state: State; dispatch: React.Dispatch<Action> } | undefined>(undefined);

function cartReducer(state: State, action: Action): State {
  switch (action.type) {
    case "SET_CART":
      return { items: action.payload };
    case "ADD_ITEM":
      // If item exists, increase quantity
      const existing = state.items.find(i => i.product_id === action.payload.product_id);
      if (existing) {
        return {
          items: state.items.map(i =>
            i.product_id === action.payload.product_id
              ? { ...i, quantity: i.quantity + action.payload.quantity }
              : i
          ),
        };
      }
      return { items: [...state.items, action.payload] };
     case "UPDATE_ITEM":
      return { items: state.items.map(i => i.id === action.payload.id ? action.payload : i) };
    case "REMOVE_ITEM":
      return { items: state.items.filter(i => i.id !== action.payload) };
    case "CLEAR_CART":
      return { items: [] };
    default:
      return state;
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, { items: [] });
   // Load cart from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem("cart");
    if (stored) dispatch({ type: "SET_CART", payload: JSON.parse(stored) });
  }, []);

  // Persist cart to localStorage on change
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(state.items));
  }, [state.items]);

  return <CartContext.Provider value={{ state, dispatch }}>{children}</CartContext.Provider>;
}

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within CartProvider");
  return context;
};
