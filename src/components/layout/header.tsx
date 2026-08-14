"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronDown, LogOut, Menu, Search, ShoppingBag, UserRound } from "lucide-react";
import { useCart } from "@/context/cart-context";
import { useAuth } from "@/context/auth-context";
import { ThemeToggle } from "@/components/ui/theme-toggle";

export function Header() {
  const { items, openCart } = useCart();
  const { user, loading, logOut, authMessage, clearAuthMessage } = useAuth();
  const router = useRouter();
  const [profileOpen, setProfileOpen] = useState(false);
  const [query, setQuery] = useState("");
  const count = items.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    if (!authMessage) {
      return;
    }

    const timeout = window.setTimeout(clearAuthMessage, 3500);
    return () => window.clearTimeout(timeout);
  }, [authMessage, clearAuthMessage]);

  async function signOutAndRedirect() {
    await logOut();
    setProfileOpen(false);
    router.push("/");
  }

  function submitSearch(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    router.push(`/collection?search=${encodeURIComponent(query)}`);
  }

  return (
    <header className="sticky top-0 z-40 border-b border-black/10 bg-white/95 backdrop-blur dark:border-white/10 dark:bg-obsidian/95">
      {authMessage ? (
        <div className="fixed right-4 top-24 z-50 rounded-md border border-black/10 bg-white px-4 py-3 text-sm font-semibold text-ink shadow-lg dark:border-white/15 dark:bg-night dark:text-moon">
          {authMessage}
        </div>
      ) : null}
      <div className="bg-ink px-4 py-2 text-center text-xs font-semibold uppercase tracking-[0.16em] text-white dark:bg-night">
        Free shipping over $50 | premium quality | unbeatable prices
      </div>
      <nav className="mx-auto flex min-h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8" aria-label="Primary">
        <button className="inline-flex h-12 w-12 items-center justify-center rounded-md lg:hidden" aria-label="Open navigation">
          <Menu className="h-6 w-6" />
        </button>
        <Link href="/" className="font-serif text-2xl font-bold text-ink dark:text-moon">
          Jerseysome
        </Link>
        <div className="hidden items-center gap-8 text-sm font-semibold lg:flex">
          <Link href="/collection">Shop All</Link>
          <Link href="/collection?category=Essential%20Tees">Essential Tees</Link>
          <Link href="/collection?category=Custom%20Jerseys">Custom Jerseys</Link>
          <Link href="/collection?category=Premium%20Blends">Premium Blends</Link>
        </div>
        <div className="flex items-center gap-2">
          <form className="hidden min-h-12 items-center gap-2 rounded-md border border-black/10 bg-paper px-3 dark:border-white/15 dark:bg-night lg:flex" onSubmit={submitSearch}>
            <Search className="h-4 w-4 text-charcoal dark:text-moon" />
            <label className="sr-only" htmlFor="site-search">Search Jerseysome</label>
            <input
              id="site-search"
              className="w-40 bg-transparent text-sm outline-none placeholder:text-charcoal dark:placeholder:text-moon/60"
              placeholder="Search jerseys..."
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </form>
          <ThemeToggle compact />
          {!loading && user ? (
            <div className="relative">
              <button
                className="hidden min-h-12 items-center gap-2 rounded-md border border-black/10 bg-white px-3 text-sm font-semibold dark:border-white/15 dark:bg-night sm:inline-flex"
                onClick={() => setProfileOpen((open) => !open)}
                type="button"
                aria-expanded={profileOpen}
              >
                <span className="grid h-8 w-8 place-items-center rounded-full bg-gold text-xs font-bold text-ink">
                  {(user.displayName ?? user.email ?? "J").slice(0, 1).toUpperCase()}
                </span>
                <span>Profile</span>
                <ChevronDown className="h-4 w-4" />
              </button>
              {profileOpen ? (
                <div className="absolute right-0 mt-2 w-72 rounded-md border border-black/10 bg-white p-3 shadow-xl dark:border-white/15 dark:bg-night">
                  <p className="text-sm font-bold">{user.displayName || "Jerseysome Member"}</p>
                  <p className="mt-1 truncate text-xs text-charcoal dark:text-moon/70">{user.email}</p>
                  <div className="my-3 h-px bg-black/10 dark:bg-white/10" />
                  {["My Orders", "Saved Wishlist", "Account Settings"].map((item) => (
                    <Link key={item} className="block rounded-md px-3 py-3 text-sm font-semibold hover:bg-paper dark:hover:bg-obsidian" href="/account" onClick={() => setProfileOpen(false)}>
                      {item}
                    </Link>
                  ))}
                  <button className="mt-2 flex min-h-12 w-full items-center gap-2 rounded-md bg-ink px-3 text-sm font-bold text-white dark:bg-dark-gold dark:text-ink" onClick={signOutAndRedirect} type="button">
                    <LogOut className="h-4 w-4" />
                    Sign Out
                  </button>
                </div>
              ) : null}
            </div>
          ) : (
            <div className="hidden items-center gap-2 sm:flex">
              <Link className="inline-flex min-h-12 items-center rounded-md px-3 text-sm font-bold" href="/login">
                Log In
              </Link>
              <Link className="inline-flex min-h-12 items-center rounded-md bg-gold px-4 text-sm font-bold text-ink" href="/signup">
                Sign Up
              </Link>
            </div>
          )}
          <Link className="inline-flex h-12 w-12 items-center justify-center rounded-md sm:hidden" href="/account" aria-label="Account">
            <UserRound className="h-5 w-5" />
          </Link>
          <button className="relative inline-flex h-12 w-12 items-center justify-center rounded-md" onClick={openCart} aria-label={`Open cart with ${count} items`}>
            <ShoppingBag className="h-5 w-5" />
            {count ? (
              <span className="absolute right-1 top-1 grid h-5 min-w-5 place-items-center rounded-full bg-gold px-1 text-[11px] font-bold text-ink">
                {count}
              </span>
            ) : null}
          </button>
        </div>
      </nav>
    </header>
  );
}
