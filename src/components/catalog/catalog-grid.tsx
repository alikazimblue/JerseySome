"use client";

import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal } from "lucide-react";
import { ProductCard } from "@/components/catalog/product-card";
import type { FitType, Product, ProductCategory } from "@/lib/types";

const sizes = ["XS", "S", "M", "L", "XL", "2XL", "3XL"];
const categories: ProductCategory[] = ["Essential Tees", "Custom Jerseys", "Casual Fits", "Premium Blends"];
const fits: FitType[] = ["Slim", "Regular", "Relaxed"];
const fabrics = ["Organic Cotton", "Performance Knit", "Linen Cotton", "Heavy Cotton"];
const colors = [
  { name: "White", hex: "#FFFFFF" },
  { name: "Black", hex: "#111111" },
  { name: "Cobalt", hex: "#2247A8" },
  { name: "Sky", hex: "#B7D8F2" },
  { name: "Sand", hex: "#D8CFB8" }
];

export function CatalogGrid({ products }: { products: Product[] }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [selectedSize, setSelectedSize] = useState(searchParams.get("size") ?? "");
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get("category") ?? "");
  const [selectedFit, setSelectedFit] = useState(searchParams.get("fit") ?? "");
  const [selectedFabric, setSelectedFabric] = useState("");
  const [selectedColor, setSelectedColor] = useState(searchParams.get("color") ?? "");
  const [search, setSearch] = useState(searchParams.get("search") ?? "");
  const [maxPrice, setMaxPrice] = useState(40);
  const [sort, setSort] = useState(searchParams.get("sort") ?? "best");

  function updateParam(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    router.replace(`/collection?${params.toString()}`, { scroll: false });
  }

  const filteredProducts = useMemo(() => {
    const next = products
      .filter((product) => !selectedSize || product.sizes.includes(selectedSize))
      .filter((product) => !selectedCategory || product.category === selectedCategory)
      .filter((product) => !selectedFit || product.fit === selectedFit)
      .filter((product) => !selectedFabric || product.fabric === selectedFabric)
      .filter((product) => !selectedColor || product.colors.some((color) => color.name === selectedColor || color.hex === selectedColor))
      .filter((product) => !search || `${product.title} ${product.description} ${product.category}`.toLowerCase().includes(search.toLowerCase()))
      .filter((product) => product.basePrice <= maxPrice);

    return next.sort((a, b) => {
      if (sort === "low") return a.basePrice - b.basePrice;
      if (sort === "high") return b.basePrice - a.basePrice;
      if (sort === "new") return a.newestRank - b.newestRank;
      return a.bestSellingRank - b.bestSellingRank;
    });
  }, [products, selectedSize, selectedCategory, selectedFit, selectedFabric, selectedColor, search, maxPrice, sort]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-6 border-b border-black/10 pb-6 dark:border-white/10 lg:flex-row lg:items-end">
        <div>
          <h1 className="font-serif text-4xl font-bold text-ink dark:text-moon sm:text-5xl">Jerseysome Apparel</h1>
          <p className="mt-3 max-w-2xl text-charcoal dark:text-moon/70">Fast filters for tees, custom jerseys, casual fits, and premium blends.</p>
        </div>
        <label className="grid gap-2 text-sm font-semibold dark:text-moon">
          Sort
          <select
            className="min-h-12 rounded-md border border-black/15 bg-white px-3 dark:border-white/15 dark:bg-night"
            value={sort}
            onChange={(event) => {
              setSort(event.target.value);
              updateParam("sort", event.target.value);
            }}
          >
            <option value="best">Best Selling</option>
            <option value="new">Newest</option>
            <option value="low">Price Low-to-High</option>
            <option value="high">Price High-to-Low</option>
          </select>
        </label>
      </div>
      <div className="sticky top-[105px] z-30 -mx-4 border-b border-black/10 bg-paper/95 px-4 py-4 backdrop-blur dark:border-white/10 dark:bg-obsidian/95 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-4">
          <div className="flex items-center gap-3">
            <SlidersHorizontal className="h-5 w-5 text-gold" />
            <p className="text-sm font-bold uppercase tracking-[0.12em]">Quick Filters</p>
          </div>
          <div className="grid gap-3 xl:grid-cols-[1fr_auto] xl:items-start">
            <div className="flex gap-2 overflow-x-auto pb-1">
              <FilterPills label="Category" options={categories} value={selectedCategory} paramKey="category" setValue={setSelectedCategory} updateParam={updateParam} />
              <FilterPills label="Fit" options={fits} value={selectedFit} paramKey="fit" setValue={setSelectedFit} updateParam={updateParam} />
              <FilterPills label="Size" options={sizes} value={selectedSize} paramKey="size" setValue={setSelectedSize} updateParam={updateParam} />
            </div>
            <label className="flex min-h-12 items-center gap-2 rounded-md border border-black/10 bg-white px-3 dark:border-white/15 dark:bg-night">
              <Search className="h-4 w-4" />
              <span className="sr-only">Search products</span>
              <input
                className="w-full bg-transparent text-sm outline-none"
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value);
                  updateParam("search", event.target.value);
                }}
                placeholder="Search apparel"
              />
            </label>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <label className="text-sm font-semibold">
              Fabric
              <select className="ml-2 min-h-12 rounded-md border border-black/15 bg-white px-3 dark:border-white/15 dark:bg-night" value={selectedFabric} onChange={(event) => setSelectedFabric(event.target.value)}>
                <option value="">All fabrics</option>
                {fabrics.map((fabric) => <option key={fabric} value={fabric}>{fabric}</option>)}
              </select>
            </label>
            <label className="text-sm font-semibold">
              Under ${maxPrice}
              <input className="ml-3 align-middle accent-gold" type="range" min="24" max="40" value={maxPrice} onChange={(event) => setMaxPrice(Number(event.target.value))} />
            </label>
            <div className="flex items-center gap-2">
              {colors.map((color) => (
                <button
                  key={color.name}
                  className={`h-9 w-9 rounded-full border border-black/15 ${selectedColor === color.name ? "outline outline-2 outline-offset-2 outline-gold" : ""}`}
                  style={{ backgroundColor: color.hex }}
                  onClick={() => {
                    const nextColor = selectedColor === color.name ? "" : color.name;
                    setSelectedColor(nextColor);
                    updateParam("color", nextColor);
                  }}
                  title={color.name}
                  type="button"
                  aria-label={`Filter ${color.name} apparel`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
      <section className="py-8">
          <div className="mb-5 text-sm text-charcoal dark:text-moon/70" aria-live="polite">
            {filteredProducts.length} styles found
          </div>
          <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 xl:grid-cols-3">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
      </section>
    </div>
  );
}

function FilterPills({
  label,
  options,
  value,
  setValue,
  updateParam,
  paramKey
}: {
  label: string;
  options: string[];
  value: string;
  setValue: (value: string) => void;
  updateParam?: (key: string, value: string) => void;
  paramKey?: string;
}) {
  function selectValue(nextValue: string) {
    setValue(nextValue);
    if (updateParam && paramKey) {
      updateParam(paramKey, nextValue);
    }
  }

  return (
    <fieldset className="flex shrink-0 items-center gap-2">
      <legend className="sr-only">{label}</legend>
      <div className="flex gap-2">
        <button
          className={`min-h-12 whitespace-nowrap rounded-md px-3 text-sm font-semibold ring-1 ${value === "" ? "bg-ink text-white ring-ink dark:bg-dark-gold dark:text-ink" : "bg-white text-ink ring-black/10 dark:bg-night dark:text-moon dark:ring-white/15"}`}
          onClick={() => selectValue("")}
          type="button"
        >
          All
        </button>
        {options.map((option) => (
          <button
            key={option}
            className={`min-h-12 whitespace-nowrap rounded-md px-3 text-sm font-semibold ring-1 ${value === option ? "bg-ink text-white ring-ink dark:bg-dark-gold dark:text-ink" : "bg-white text-ink ring-black/10 dark:bg-night dark:text-moon dark:ring-white/15"}`}
            onClick={() => selectValue(option)}
            type="button"
          >
            {option}
          </button>
        ))}
      </div>
    </fieldset>
  );
}
