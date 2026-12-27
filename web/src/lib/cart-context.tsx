"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

export type CartLine = { slug: string; qty: number };

type CartValue = {
  lines: CartLine[];
  count: number;
  ready: boolean;
  /** last add event — drives the "added to cart" toast and badge bump */
  lastAdded: { slug: string; qty: number; at: number } | null;
  add: (slug: string, qty?: number) => void;
  setQty: (slug: string, qty: number) => void;
  remove: (slug: string) => void;
  clear: () => void;
};

const CartContext = createContext<CartValue | null>(null);
const STORAGE_KEY = "korkom-cart-v1";

// Mock persistence in the browser. Server cart (Redis) replaces this once the API exists.
const DEMO_CART: CartLine[] = [
  { slug: "monterrey-05-ral3005", qty: 129 },
  { slug: "konek-r110-ral3005", qty: 6 },
  { slug: "samorez-48x35-ral3005", qty: 3 },
];

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [ready, setReady] = useState(false);
  const [lastAdded, setLastAdded] = useState<CartValue["lastAdded"]>(null);

  useEffect(() => {
    let initial = DEMO_CART;
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) initial = JSON.parse(raw) as CartLine[];
    } catch {
      /* storage unavailable — keep demo cart */
    }
    setLines(initial);
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch {
      /* ignore */
    }
  }, [lines, ready]);

  const add = useCallback((slug: string, qty = 1) => {
    setLastAdded({ slug, qty, at: Date.now() });
    setLines((prev) => {
      const found = prev.find((l) => l.slug === slug);
      if (found) return prev.map((l) => (l.slug === slug ? { ...l, qty: l.qty + qty } : l));
      return [...prev, { slug, qty }];
    });
  }, []);

  const setQty = useCallback((slug: string, qty: number) => {
    setLines((prev) => (qty <= 0 ? prev.filter((l) => l.slug !== slug) : prev.map((l) => (l.slug === slug ? { ...l, qty } : l))));
  }, []);

  const remove = useCallback((slug: string) => setLines((prev) => prev.filter((l) => l.slug !== slug)), []);
  const clear = useCallback(() => setLines([]), []);

  const value = useMemo(
    () => ({ lines, count: lines.length, ready, lastAdded, add, setQty, remove, clear }),
    [lines, ready, lastAdded, add, setQty, remove, clear],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
