"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import type { StoreKey } from "../lib/shopify";

export type CartItem = {
  store: StoreKey;
  variantId: string;
  title: string;
  variantTitle: string;
  amount: string;
  currencyCode: string;
  quantity: number;
};

type NewCartItem = Omit<CartItem, "quantity">;

type CartContextValue = {
  /** Which store's cart the drawer/checkout button currently acts on.
   * Set by whichever marketplace page is mounted (grid tab or product
   * detail page) so the drawer always matches what the shopper is looking
   * at, without every call site needing to pass it down separately. */
  activeStore: StoreKey;
  setActiveStore: (store: StoreKey) => void;
  addItem: (item: NewCartItem) => void;
  updateQuantity: (variantId: string, quantity: number) => void;
  itemsFor: (store: StoreKey) => CartItem[];
  count: (store: StoreKey) => number;
  total: (store: StoreKey) => number;
  isOpen: boolean;
  open: () => void;
  close: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

/** Lives in app/senegal/layout.tsx so it wraps both the tabbed grid page and
 * every /senegal/product/[handle] page — state survives client-side
 * navigation between them since the layout doesn't remount. */
export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [activeStore, setActiveStore] = useState<StoreKey>("senegal");
  const [isOpen, setIsOpen] = useState(false);

  const addItem = useCallback((item: NewCartItem) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.variantId === item.variantId && i.store === item.store);
      if (existing) {
        return prev.map((i) => (i === existing ? { ...i, quantity: i.quantity + 1 } : i));
      }
      return [...prev, { ...item, quantity: 1 }];
    });
    setIsOpen(true);
  }, []);

  const updateQuantity = useCallback((variantId: string, quantity: number) => {
    setItems((prev) =>
      quantity <= 0
        ? prev.filter((i) => i.variantId !== variantId)
        : prev.map((i) => (i.variantId === variantId ? { ...i, quantity } : i)),
    );
  }, []);

  const itemsFor = useCallback((store: StoreKey) => items.filter((i) => i.store === store), [items]);
  const count = useCallback((store: StoreKey) => itemsFor(store).reduce((sum, i) => sum + i.quantity, 0), [itemsFor]);
  const total = useCallback(
    (store: StoreKey) => itemsFor(store).reduce((sum, i) => sum + Number(i.amount) * i.quantity, 0),
    [itemsFor],
  );

  const value = useMemo<CartContextValue>(
    () => ({
      activeStore,
      setActiveStore,
      addItem,
      updateQuantity,
      itemsFor,
      count,
      total,
      isOpen,
      open: () => setIsOpen(true),
      close: () => setIsOpen(false),
    }),
    [activeStore, addItem, updateQuantity, itemsFor, count, total, isOpen],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within a CartProvider");
  return ctx;
}
