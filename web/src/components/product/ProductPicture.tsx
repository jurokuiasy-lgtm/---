import Image from "next/image";
import type { Product } from "@/lib/mock/catalog";
import { ProductArt } from "./ProductArt";

/** Photo card (3:4, two ready-made sizes) or the drawn placeholder for goods without a photo. */
export function ProductPicture({ product, full = false, artClassName = "w-[130%]", className = "h-full w-full object-cover", alt = "" }: { product: Product; full?: boolean; artClassName?: string; className?: string; alt?: string }) {
  if (!product.image) return <ProductArt kind={product.art} color={product.artColor} className={artClassName} label={alt || undefined} />;
  return (
    <Image
      src={full ? product.image : product.image.replace("/products/", "/products/small/")}
      alt={alt}
      width={full ? 1086 : 640}
      height={full ? 1448 : 853}
      unoptimized
      priority={full}
      className={className}
    />
  );
}
