"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { BadgeCheck, LockKeyhole, RefreshCcw, Ruler, Star, Zap } from "lucide-react";
import type { Product } from "@/lib/types";
import { money, products } from "@/lib/products";
import { productJsonLd, savingsPercent } from "@/lib/utils";
import { useCart } from "@/context/cart-context";
import { Button } from "@/components/ui/button";
import { Accordion } from "@/components/ui/accordion";
import { ProductCard } from "@/components/catalog/product-card";

export function ProductDetail({ product }: { product: Product }) {
  const [selectedImage, setSelectedImage] = useState(product.images[0]);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [selectedSize, setSelectedSize] = useState(product.sizes.includes("M") ? "M" : product.sizes[0]);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const { addItem } = useCart();

  const crossSells = useMemo(
    () => products.filter((item) => item.id !== product.id).slice(0, 3),
    [product.id]
  );

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd(product)) }} />
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <nav className="text-sm text-charcoal dark:text-moon/70" aria-label="Breadcrumb">
          <ol className="flex gap-2">
            <li>Home</li>
            <li>/</li>
            <li>{product.category}</li>
            <li>/</li>
            <li className="text-ink">{product.title}</li>
          </ol>
        </nav>
        <div className="mt-8 grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <section className="grid gap-4 lg:grid-cols-[92px_1fr]">
            <div className="order-2 flex gap-3 overflow-x-auto lg:order-1 lg:grid lg:content-start">
              {product.images.map((image) => (
                <button
                  key={image}
                  className="relative h-24 min-w-20 overflow-hidden rounded-md ring-1 ring-black/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold"
                  onClick={() => setSelectedImage(image)}
                  aria-label={`View ${product.title} image`}
                >
                  <Image src={image} alt="" fill sizes="92px" className="object-cover" />
                </button>
              ))}
            </div>
            <div className="relative order-1 aspect-[4/5] overflow-hidden rounded-md bg-white dark:bg-night lg:order-2">
              <Image src={selectedImage} alt={product.title} fill priority sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover" />
              <div className="absolute bottom-4 left-4 rounded-md bg-white/90 px-3 py-2 text-sm font-semibold">
                Fabric close-up and multi-angle gallery
              </div>
            </div>
          </section>
          <section>
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-md bg-gold px-3 py-1 text-sm font-bold text-ink">Save {savingsPercent(product)}%</span>
              <span className="flex items-center gap-1 text-sm font-semibold">
                <Star className="h-4 w-4 fill-gold text-gold" aria-hidden="true" />
                {product.averageRating} ({product.reviewCount} reviews)
              </span>
            </div>
            <h1 className="mt-4 font-serif text-4xl font-bold text-ink dark:text-moon sm:text-5xl">{product.title}</h1>
            <p className="mt-4 text-lg leading-8 text-charcoal dark:text-moon/70">{product.description}</p>
            <div className="mt-5 flex items-baseline gap-3">
              <span className="text-3xl font-bold">{money(product.basePrice)}</span>
              <span className="text-lg text-charcoal line-through">MSRP {money(product.originalPrice)}</span>
            </div>
            <fieldset className="mt-8">
              <legend className="text-sm font-bold">Color: {selectedColor.name}</legend>
              <div className="mt-3 flex gap-3">
                {product.colors.map((color) => (
                  <button
                    key={color.name}
                    className={`h-12 w-12 rounded-full border border-black/15 ${selectedColor.name === color.name ? "outline outline-2 outline-offset-2 outline-gold" : ""}`}
                    style={{ backgroundColor: color.hex }}
                    onClick={() => {
                      setSelectedColor(color);
                      setSelectedImage(color.imageUrl);
                    }}
                    aria-label={`Select ${color.name}`}
                  />
                ))}
              </div>
            </fieldset>
            <fieldset className="mt-8">
              <div className="flex items-center justify-between gap-3">
                <legend className="text-sm font-bold">Size: {selectedSize}</legend>
                <button className="inline-flex min-h-12 items-center gap-2 text-sm font-semibold underline" onClick={() => setSizeGuideOpen(true)} type="button">
                  <Ruler className="h-4 w-4" />
                  Find My Size
                </button>
              </div>
              <div className="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-7">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    className={`min-h-12 rounded-md text-sm font-bold ring-1 ${selectedSize === size ? "bg-ink text-white ring-ink dark:bg-dark-gold dark:text-ink" : "bg-white ring-black/15 dark:bg-night dark:ring-white/15"}`}
                    onClick={() => setSelectedSize(size)}
                    type="button"
                  >
                    {size}
                  </button>
                ))}
              </div>
            </fieldset>
            <div className="sticky bottom-0 z-20 mt-8 border-t border-black/10 bg-paper py-4 dark:border-white/10 dark:bg-obsidian lg:static lg:border-0 lg:bg-transparent lg:py-0">
              <div className="mb-3 flex items-baseline justify-between lg:hidden">
                <span className="text-sm font-semibold text-charcoal dark:text-moon/70">Today</span>
                <span className="text-2xl font-bold">{money(product.basePrice)}</span>
              </div>
              <Button
                className="w-full"
                onClick={() =>
                  addItem({
                    productId: product.id,
                    slug: product.slug,
                    title: product.title,
                    imageUrl: selectedColor.imageUrl,
                    color: selectedColor.name,
                    size: selectedSize,
                    quantity: 1,
                    price: product.basePrice,
                    originalPrice: product.originalPrice
                  })
                }
              >
                <Zap className="h-5 w-5" />
                Add to Cart
              </Button>
              <div className="mt-3 grid grid-cols-2 gap-3">
                <Button variant="ghost">Apple Pay</Button>
                <Button variant="ghost">Google Pay</Button>
              </div>
              <div className="mt-4 grid gap-3 text-sm font-semibold sm:grid-cols-3">
                {[
                  { label: "30-Day Easy Returns", Icon: RefreshCcw },
                  { label: "Factory-Direct Low Pricing", Icon: BadgeCheck },
                  { label: "Secure SSL Checkout", Icon: LockKeyhole }
                ].map(({ label, Icon }) => (
                  <div key={String(label)} className="flex items-center gap-2 text-charcoal dark:text-moon/70">
                    <Icon className="h-4 w-4 text-gold" />
                    <span>{String(label)}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-8">
              <Accordion
                items={[
                  { title: "Fabric & Care", content: "Wash cold, tumble dry low, and expect the fabric to soften while keeping its shape." },
                  { title: "Fit & Model Specs", content: `${product.fit} fit with enough structure through the shoulders and clean drape through the torso.` },
                  { title: "Shipping Policies", content: "Free shipping over $50, express options at checkout, and 30-day easy exchanges." }
                ]}
              />
            </div>
          </section>
        </div>
        <section className="py-16">
          <h2 className="font-serif text-3xl font-bold">Complete the Look</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {crossSells.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      </main>
      {sizeGuideOpen ? (
        <div className="fixed inset-0 z-50 grid place-items-end bg-black/40 p-4 sm:place-items-center" role="dialog" aria-modal="true" aria-label="Find my size">
          <div className="w-full max-w-lg rounded-md bg-white p-6">
            <h2 className="font-serif text-3xl font-bold">Find My Size</h2>
            <p className="mt-3 text-sm leading-7 text-charcoal">Choose your usual chest measurement and preferred drape. If between sizes, size down for sharper tailoring or up for an easy weekend shape.</p>
            <div className="mt-5 grid grid-cols-3 gap-2 text-center text-sm">
              {["Slim", "Regular", "Relaxed"].map((fit) => (
                <div key={fit} className="rounded-md bg-paper p-4 font-semibold">{fit}</div>
              ))}
            </div>
            <Button className="mt-6 w-full" onClick={() => setSizeGuideOpen(false)}>Done</Button>
          </div>
        </div>
      ) : null}
    </>
  );
}
