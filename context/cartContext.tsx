// context/CartContext.tsx
"use client";

import { createContext, useContext, useReducer, ReactNode, useEffect } from "react";

export interface Location {
  address: string;
  lat: number;
  lng: number;
}

interface CartItem {
  id: number;
  product_id: number;
  name?: string;
  price?: number;
  image_url?: string;
  quantity: number;
}

type State = {
  items: CartItem[];
  location: Location | null;
};

type Action =
  | { type: "SET_CART"; payload: CartItem[] }
  | { type: "ADD_ITEM"; payload: CartItem }
  | { type: "UPDATE_ITEM"; payload: CartItem }
  | { type: "REMOVE_ITEM"; payload: number }
  | { type: "CLEAR_CART" }
  | { type: "SET_LOCATION"; payload: Location };

const CartContext = createContext<{ state: State; dispatch: React.Dispatch<Action> } | undefined>(undefined);

function cartReducer(state: State, action: Action): State {
  switch (action.type) {
    case "SET_CART":
      return { ...state, items: action.payload };
    case "ADD_ITEM":
      // If item exists, increase quantity
      const existing = state.items.find(i => i.product_id === action.payload.product_id);
      if (existing) {
        return {
          ...state,
          items: state.items.map(i =>
            i.product_id === action.payload.product_id
              ? { ...i, quantity: i.quantity + action.payload.quantity }
              : i
          ),
        };
      }
      return { ...state, items: [...state.items, action.payload] };
    case "UPDATE_ITEM":
      return { ...state, items: state.items.map(i => i.id === action.payload.id ? action.payload : i) };
    case "REMOVE_ITEM":
      return { ...state, items: state.items.filter(i => i.id !== action.payload) };
    case "CLEAR_CART":
      return { ...state, items: [] };
    case "SET_LOCATION":
      return { ...state, location: action.payload };
    default:
      return state;
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, { items: [], location: null });

  // Load from localStorage on mount
  useEffect(() => {
    const storedCart = localStorage.getItem("cart");
    const storedLoc = localStorage.getItem("location");
    if (storedCart) dispatch({ type: "SET_CART", payload: JSON.parse(storedCart) });
    if (storedLoc) dispatch({ type: "SET_LOCATION", payload: JSON.parse(storedLoc) });
  }, []);

  // Persist to localStorage on change
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(state.items));
    if (state.location) localStorage.setItem("location", JSON.stringify(state.location));
  }, [state.items, state.location]);

  return <CartContext.Provider value={{ state, dispatch }}>{children}</CartContext.Provider>;
}

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within CartProvider");
  return context;
};
