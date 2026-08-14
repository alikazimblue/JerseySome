import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Leaf, PackageCheck, RefreshCcw, Truck } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { ProductCard } from "@/components/catalog/product-card";
import { money, products, reviews } from "@/lib/products";

const heroImage = "https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&w=1800&q=90";

export default function HomePage() {
  const bestSellers = products.filter((product) => product.featured).sort((a, b) => a.bestSellingRank - b.bestSellingRank);

  return (
    <main>
      <section className="relative min-h-[calc(100svh-128px)] overflow-hidden bg-ink text-white">
        <Image src={heroImage} alt="Premium shirt fabric and styling" fill priority sizes="100vw" className="object-cover opacity-75" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/25 to-black/10" />
        <div className="relative mx-auto flex min-h-[calc(100svh-128px)] max-w-7xl flex-col justify-center px-4 pb-16 pt-24 sm:px-6 lg:px-8">
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-gold">Jerseysome factory-direct apparel</p>
          <h1 className="mt-5 max-w-3xl font-serif text-5xl font-bold leading-tight sm:text-7xl">
            Premium Quality. Unbeatable Prices.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-white/80">
            Custom/lifestyle jerseys, premium tees, and polished casual fits with honest pricing.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/collection?category=Custom%20Jerseys">Shop Jerseys</ButtonLink>
            <ButtonLink href="/collection" variant="ghost">Shop Apparel</ButtonLink>
          </div>
        </div>
      </section>

      <section className="bg-white py-10 dark:bg-night">
        <div className="mx-auto grid max-w-7xl gap-4 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          {[
            { label: "Premium Fabric Standards", Icon: Leaf },
            { label: "Zero Middleman Markup", Icon: PackageCheck },
            { label: "Express Shipping", Icon: Truck },
            { label: "Hassle-Free Exchanges", Icon: RefreshCcw }
          ].map(({ label, Icon }) => (
            <div key={String(label)} className="flex min-h-24 items-center gap-4 border-b border-black/10 py-4 sm:border-0">
              <span className="grid h-12 w-12 place-items-center rounded-md bg-paper text-ink dark:bg-obsidian dark:text-moon">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <p className="font-semibold">{String(label)}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-6">
          <div>
            <h2 className="font-serif text-4xl font-bold">Shop by Category</h2>
            <p className="mt-3 text-charcoal dark:text-moon/70">Essential tees, custom jerseys, casual fits, and premium blends.</p>
          </div>
          <ButtonLink href="/collection" variant="ghost" className="hidden sm:inline-flex">
            View All
            <ArrowRight className="h-4 w-4" />
          </ButtonLink>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <Link key={product.category} href={`/collection?category=${encodeURIComponent(product.category)}`} className="group relative aspect-[4/5] overflow-hidden rounded-md bg-ink text-white">
              <Image src={product.images[0]} alt="" fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover opacity-80 transition duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5">
                <p className="text-2xl font-bold">{product.category}</p>
                <p className="mt-1 text-sm text-white/80">From {money(product.basePrice)}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-white py-16 dark:bg-night">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-4xl font-bold">Best Sellers</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {bestSellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-gold">Why quality costs less</p>
            <h2 className="mt-3 font-serif text-4xl font-bold">Same obsessive construction. Less retail theater.</h2>
          </div>
          <div className="overflow-hidden rounded-md border border-black/10 bg-white">
            {[
              ["Traditional retail", "$65", "Wholesale, distributor, retail rent, promo margin"],
              ["Jerseysome direct", "$24.99", "Fabric, ethical production, direct shipping, fair margin"]
            ].map((row) => (
              <div key={row[0]} className="grid gap-3 border-b border-black/10 p-5 last:border-0 dark:border-white/10 sm:grid-cols-[1fr_120px_1.5fr]">
                <span className="font-semibold">{row[0]}</span>
                <span className="font-bold text-ink dark:text-moon">{row[1]}</span>
                <span className="text-sm leading-6 text-charcoal dark:text-moon/70">{row[2]}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 dark:bg-night">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-4xl font-bold">Verified Photo Reviews</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {reviews.map((review) => (
              <article key={review.id} className="rounded-md border border-black/10 p-4 dark:border-white/10">
                <Image src={review.imageAttachments[0]} alt="" width={480} height={560} className="aspect-[4/3] w-full rounded-md object-cover" />
                <p className="mt-4 text-sm leading-7 text-charcoal dark:text-moon/70">"{review.text}"</p>
                <p className="mt-3 text-sm font-bold">{review.reviewerName} | Verified purchaser</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6">
        <h2 className="font-serif text-4xl font-bold">Get 10% Off Your First Order</h2>
        <p className="mt-3 text-charcoal">Join for restock alerts, fit drops, and private pricing notes.</p>
        <form className="mt-6 grid gap-3 sm:grid-cols-[1fr_auto]">
          <label className="sr-only" htmlFor="newsletter">Email address</label>
          <input id="newsletter" type="email" placeholder="you@example.com" className="min-h-12 rounded-md border border-black/15 bg-white px-4" />
          <button className="min-h-12 rounded-md bg-gold px-6 font-bold text-ink" type="submit">Claim 10%</button>
        </form>
      </section>
    </main>
  );
}
