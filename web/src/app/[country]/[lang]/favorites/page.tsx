import type { Metadata } from "next";
import { FavoritesView } from "@/components/product/FavoritesView";

export const metadata: Metadata = { title: "Избранное", robots: { index: false } };

export default function FavoritesPage() {
  return (
    <div className="container-page pt-6 pb-10 md:pt-10 md:pb-16">
      <FavoritesView />
    </div>
  );
}
