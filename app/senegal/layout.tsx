import type { ReactNode } from "react";
import { CartProvider } from "./CartContext";
import CartDrawer from "./CartDrawer";

/** Wraps every /senegal route (the tabbed grid page and each
 * /senegal/product/[handle] page) in one shared cart — since this layout
 * doesn't remount on client-side navigation between them, the cart survives
 * a shopper going from the grid into a product page and back. */
export default function SenegalLayout({ children }: { children: ReactNode }) {
  return (
    <CartProvider>
      {children}
      <CartDrawer />
    </CartProvider>
  );
}
