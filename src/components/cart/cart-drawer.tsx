"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, X } from "lucide-react";
import { useCart } from "@/context/cart-context";
import { money } from "@/lib/products";
import { ButtonLink } from "@/components/ui/button";

const freeShippingThreshold = 50;

export function CartDrawer() {
  const { items, isOpen, closeCart, subtotal, setQuantity, removeItem } = useCart();
  const remaining = Math.max(0, freeShippingThreshold - subtotal);
  const progress = Math.min(100, (subtotal / freeShippingThreshold) * 100);

  return (
    <div className={isOpen ? "fixed inset-0 z-50" : "pointer-events-none fixed inset-0 z-50"} aria-hidden={!isOpen}>
      <button className={isOpen ? "absolute inset-0 bg-black/35" : "absolute inset-0 bg-black/0"} onClick={closeCart} aria-label="Close cart overlay" />
      <aside
        className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-white shadow-drawer transition-transform duration-300 dark:bg-night ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
        aria-label="Shopping cart"
      >
        <div className="flex min-h-16 items-center justify-between border-b border-black/10 px-5 dark:border-white/10">
          <h2 className="text-lg font-semibold">Your Cart</h2>
          <button className="grid h-12 w-12 place-items-center rounded-md" onClick={closeCart} aria-label="Close cart">
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="border-b border-black/10 px-5 py-4 dark:border-white/10">
          <p className="text-sm font-semibold">
            {remaining > 0 ? `Add ${money(remaining)} more for Free Express Shipping` : "Free Express Shipping unlocked"}
          </p>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-black/10">
            <div className="h-full rounded-full bg-gold" style={{ width: `${progress}%` }} />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {items.length ? (
            <div className="grid gap-5">
              {items.map((item) => (
                <article key={`${item.productId}-${item.color}-${item.size}`} className="grid grid-cols-[88px_1fr] gap-4">
                  <Image src={item.imageUrl} alt="" width={176} height={220} className="aspect-[4/5] rounded-md object-cover" />
                  <div>
                    <div className="flex justify-between gap-3">
                      <div>
                        <h3 className="text-sm font-semibold">{item.title}</h3>
                        <p className="mt-1 text-xs text-charcoal">{item.color} / {item.size}</p>
                      </div>
                      <button onClick={() => removeItem(item.productId, item.size, item.color)} className="h-10 w-10 text-charcoal" aria-label={`Remove ${item.title}`}>
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex items-center rounded-md border border-black/10">
                        <button className="grid h-10 w-10 place-items-center" onClick={() => setQuantity(item.productId, item.size, item.color, item.quantity - 1)} aria-label="Decrease quantity">
                          <Minus className="h-4 w-4" />
                        </button>
                        <span className="min-w-8 text-center text-sm font-semibold">{item.quantity}</span>
                        <button className="grid h-10 w-10 place-items-center" onClick={() => setQuantity(item.productId, item.size, item.color, item.quantity + 1)} aria-label="Increase quantity">
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>
                      <p className="text-sm font-semibold">{money(item.price * item.quantity)}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="grid h-full place-items-center text-center">
              <div>
                <p className="text-lg font-semibold">Your cart is ready for good shirts.</p>
                <Link className="mt-4 inline-block text-sm font-semibold underline" href="/collection" onClick={closeCart}>
                  Shop best sellers
                </Link>
              </div>
            </div>
          )}
        </div>
          <div className="border-t border-black/10 p-5 dark:border-white/10">
          <label className="text-sm font-semibold" htmlFor="coupon">Coupon</label>
          <input id="coupon" className="mt-2 min-h-12 w-full rounded-md border border-black/15 bg-white px-3 text-sm dark:border-white/15 dark:bg-obsidian" placeholder="FIRST10" />
          <div className="mt-4 flex justify-between text-base font-semibold">
            <span>Subtotal</span>
            <span>{money(subtotal)}</span>
          </div>
          <ButtonLink className={items.length ? "mt-4 w-full" : "pointer-events-none mt-4 w-full opacity-50"} href="/checkout">
            Proceed to Checkout
          </ButtonLink>
        </div>
      </aside>
    </div>
  );
}
