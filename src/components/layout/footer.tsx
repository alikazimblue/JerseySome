import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.3fr_1fr_1fr_1fr] lg:px-8">
        <div>
          <p className="font-serif text-3xl font-bold">Jerseysome</p>
          <p className="mt-4 max-w-sm text-sm leading-7 text-white/70">
            Premium apparel and custom lifestyle jerseys without retail markup.
          </p>
        </div>
        <div>
          <h2 className="text-sm font-semibold">Shop</h2>
          <div className="mt-4 grid gap-3 text-sm text-white/70">
            <Link href="/collection">All Shirts</Link>
            <Link href="/collection?category=Essential%20Tees">Essential Tees</Link>
            <Link href="/collection?category=Custom%20Jerseys">Custom Jerseys</Link>
          </div>
        </div>
        <div>
          <h2 className="text-sm font-semibold">Care</h2>
          <div className="mt-4 grid gap-3 text-sm text-white/70">
            <span>Free returns</span>
            <span>Express shipping</span>
            <span>Size support</span>
          </div>
        </div>
        <div>
          <h2 className="text-sm font-semibold">Contact</h2>
          <p className="mt-4 text-sm text-white/70">support@loomline.example</p>
        </div>
      </div>
    </footer>
  );
}
