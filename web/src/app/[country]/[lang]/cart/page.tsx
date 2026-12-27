import type { Metadata } from "next";
import { CartView } from "@/components/cart/CartView";

export const metadata: Metadata = { title: "Корзина" };

export default function CartPage() {
  return (
    <div className="container-page pt-6 pb-10 md:pt-10 md:pb-16">
      <CartView />
    </div>
  );
}
