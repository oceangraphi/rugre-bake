import { createContext, useContext, useEffect, useReducer, type ReactNode } from "react";
import { PRODUCTS, PRODUCT_BY_NAME, type Product } from "./products";

export type CartItem = {
  name: string;
  priceValue: number;
  qty: number;
};

type CartState = CartItem[];

type CartAction =
  | { type: "add"; name: string }
  | { type: "remove"; name: string }
  | { type: "setQty"; name: string; qty: number }
  | { type: "clear" }
  | { type: "hydrate"; state: CartState };

const STORAGE_KEY = "rugre-cart";

function reducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "add": {
      const existing = state.find((i) => i.name === action.name);
      if (existing) {
        return state.map((i) => (i.name === action.name ? { ...i, qty: i.qty + 1 } : i));
      }
      const product = PRODUCT_BY_NAME[action.name];
      if (!product) return state;
      return [...state, { name: product.name, priceValue: product.priceValue, qty: 1 }];
    }
    case "remove":
      return state.filter((i) => i.name !== action.name);
    case "setQty": {
      if (action.qty <= 0) return state.filter((i) => i.name !== action.name);
      return state.map((i) => (i.name === action.name ? { ...i, qty: action.qty } : i));
    }
    case "clear":
      return [];
    case "hydrate":
      return action.state;
    default:
      return state;
  }
}

type CartContextValue = {
  items: CartItem[];
  count: number;
  subtotal: number;
  add: (name: string) => void;
  remove: (name: string) => void;
  setQty: (name: string, qty: number) => void;
  clear: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, dispatch] = useReducer(reducer, []);

  // hydrate from localStorage on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as CartState;
        if (Array.isArray(parsed)) dispatch({ type: "hydrate", state: parsed });
      }
    } catch {
      // ignore corrupted storage
    }
  }, []);

  // persist on change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // ignore quota errors
    }
  }, [items]);

  const count = items.reduce((sum, i) => sum + i.qty, 0);
  const subtotal = items.reduce((sum, i) => sum + i.qty * i.priceValue, 0);

  const value: CartContextValue = {
    items,
    count,
    subtotal,
    add: (name) => dispatch({ type: "add", name }),
    remove: (name) => dispatch({ type: "remove", name }),
    setQty: (name, qty) => dispatch({ type: "setQty", name, qty }),
    clear: () => dispatch({ type: "clear" }),
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}

export function getProduct(name: string): Product | undefined {
  return PRODUCT_BY_NAME[name];
}

export { PRODUCTS };
