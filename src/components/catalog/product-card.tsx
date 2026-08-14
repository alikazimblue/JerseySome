"use client";

import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";
import type { Product } from "@/lib/types";
import { money } from "@/lib/products";
import { savingsPercent } from "@/lib/utils";
import { useCart } from "@/context/cart-context";
import { Button } from "@/components/ui/button";

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const firstColor = product.colors[0];
  const secondImage = product.images[1] ?? product.images[0];

  return (
    <article className="group">
      <Link href={`/products/${product.slug}`} className="block overflow-hidden rounded-md bg-white">
        <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-white dark:bg-night">
          <Image
            src={product.images[0]}
            alt={product.title}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition duration-500 group-hover:scale-105 group-hover:opacity-0"
          />
          <Image
            src={secondImage}
            alt=""
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover opacity-0 transition duration-500 group-hover:scale-105 group-hover:opacity-100"
          />
          <span className="absolute left-3 top-3 rounded-md bg-white px-2 py-1 text-xs font-bold text-ink shadow-sm">
            Save {savingsPercent(product)}%
          </span>
        </div>
      </Link>
      <div className="mt-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <Link href={`/products/${product.slug}`} className="font-semibold text-ink dark:text-moon">
              {product.title}
            </Link>
            <p className="mt-1 text-sm text-charcoal dark:text-moon/70">{product.fit} fit | {product.fabric}</p>
          </div>
          <div className="flex items-center gap-1 rounded-md bg-white px-2 py-1 text-xs font-semibold dark:bg-night">
            <Star className="h-3.5 w-3.5 fill-gold text-gold" aria-hidden="true" />
            {product.averageRating}
          </div>
        </div>
        <div className="mt-3 flex items-baseline gap-2">
          <span className="text-lg font-bold">{money(product.basePrice)}</span>
          <span className="text-sm text-charcoal line-through dark:text-moon/60">MSRP {money(product.originalPrice)}</span>
        </div>
        <div className="mt-3 flex gap-2" aria-label={`${product.title} colors`}>
          {product.colors.map((color) => (
            <span
              key={color.name}
              className="h-6 w-6 rounded-full border border-black/15"
              style={{ backgroundColor: color.hex }}
              title={color.name}
            />
          ))}
        </div>
        <Button
          className="mt-4 w-full"
          variant="secondary"
          onClick={() =>
            addItem({
              productId: product.id,
              slug: product.slug,
              title: product.title,
              imageUrl: firstColor.imageUrl,
              color: firstColor.name,
              size: product.sizes.includes("M") ? "M" : product.sizes[0],
              quantity: 1,
              price: product.basePrice,
              originalPrice: product.originalPrice
            })
          }
        >
          Quick Add
        </Button>
      </div>
    </article>
  );
}
