"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { getProduct } from "@/lib/mock/catalog";

/** `option` is the chosen colour, tip… The same product with another option is another line. */
export type CartLine = { slug: string; qty: number; option?: string };

export const lineKey = (l: { slug: string; option?: string }) => (l.option ? `${l.slug}|${l.option}` : l.slug);

type CartValue = {
  lines: CartLine[];
  count: number;
  ready: boolean;
  /** last add event — drives the "added to cart" toast and badge bump */
  lastAdded: { slug: string; qty: number; at: number } | null;
  add: (slug: string, qty?: number, option?: string) => void;
  setQty: (key: string, qty: number) => void;
  remove: (key: string) => void;
  clear: () => void;
};

const CartContext = createContext<CartValue | null>(null);
const STORAGE_KEY = "korkom-cart-v2";

// Mock persistence in the browser. Server cart (Redis) replaces this once the API exists.

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [ready, setReady] = useState(false);
  const [lastAdded, setLastAdded] = useState<CartValue["lastAdded"]>(null);

  useEffect(() => {
    let initial: CartLine[] = [];
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      // goods taken off the site leave old carts too
      if (raw) initial = (JSON.parse(raw) as CartLine[]).filter((l) => getProduct(l.slug));
    } catch {
      /* storage unavailable — start with an empty cart */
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

  const add = useCallback((slug: string, qty = 1, option?: string) => {
    setLastAdded({ slug, qty, at: Date.now() });
    setLines((prev) => {
      const key = lineKey({ slug, option });
      if (prev.some((l) => lineKey(l) === key)) return prev.map((l) => (lineKey(l) === key ? { ...l, qty: l.qty + qty } : l));
      return [...prev, option ? { slug, qty, option } : { slug, qty }];
    });
  }, []);

  const setQty = useCallback((key: string, qty: number) => {
    setLines((prev) => (qty <= 0 ? prev.filter((l) => lineKey(l) !== key) : prev.map((l) => (lineKey(l) === key ? { ...l, qty } : l))));
  }, []);

  const remove = useCallback((key: string) => setLines((prev) => prev.filter((l) => lineKey(l) !== key)), []);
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
