"use client";

import { useState, useTransition } from "react";
import { ShieldCheck } from "lucide-react";
import { createOrder, verifyInventory } from "@/actions/orders";
import { useCart } from "@/context/cart-context";
import { money } from "@/lib/products";
import { Button } from "@/components/ui/button";

export default function CheckoutPage() {
  const { items, subtotal } = useCart();
  const [pending, startTransition] = useTransition();
  const [message, setMessage] = useState("");

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    startTransition(async () => {
      const inventory = await verifyInventory(items);
      if (!inventory.ok) {
        setMessage(inventory.message ?? "One or more selected items are unavailable.");
        return;
      }
      const result = await createOrder({
        guestEmail: String(data.get("email")),
        items,
        shippingAddress: {
          name: String(data.get("name")),
          line1: String(data.get("line1")),
          city: String(data.get("city")),
          region: String(data.get("region")),
          postalCode: String(data.get("postalCode")),
          country: "US"
        }
      });
      setMessage(result.ok ? `Order ${result.orderId} created for payment capture.` : result.message ?? "Checkout could not be completed.");
    });
  }

  return (
    <main className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1fr_420px] lg:px-8">
      <section>
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-gold">Secure checkout</p>
        <h1 className="mt-3 font-serif text-5xl font-bold">Almost yours.</h1>
        <form className="mt-8 grid gap-4" onSubmit={submit}>
          {["email", "name", "line1", "city", "region", "postalCode"].map((field) => (
            <label key={field} className="grid gap-2 text-sm font-semibold capitalize">
              {field === "line1" ? "Address" : field}
              <input className="min-h-12 rounded-md border border-black/15 bg-white px-3" name={field} required />
            </label>
          ))}
          <div className="rounded-md border border-black/10 bg-white p-4">
            <div className="flex items-center gap-2 font-bold">
              <ShieldCheck className="h-5 w-5 text-gold" />
              Payment
            </div>
            <p className="mt-2 text-sm leading-7 text-charcoal">
              Stripe, Apple Pay, Google Pay, BNPL, and Google Places address autocomplete are ready integration points once credentials are attached.
            </p>
          </div>
          {message ? <p className="text-sm font-semibold" role="status">{message}</p> : null}
          <Button type="submit" disabled={pending || !items.length}>{pending ? "Verifying..." : "Place Order"}</Button>
        </form>
      </section>
      <aside className="h-fit rounded-md border border-black/10 bg-white p-6 lg:sticky lg:top-28">
        <h2 className="text-xl font-bold">Order Summary</h2>
        <div className="mt-5 grid gap-4">
          {items.map((item) => (
            <div key={`${item.productId}-${item.color}-${item.size}`} className="flex justify-between gap-4 text-sm">
              <span>{item.quantity} x {item.title}</span>
              <span className="font-semibold">{money(item.price * item.quantity)}</span>
            </div>
          ))}
        </div>
        <div className="mt-6 border-t border-black/10 pt-5">
          <div className="flex justify-between font-bold">
            <span>Subtotal</span>
            <span>{money(subtotal)}</span>
          </div>
          <p className="mt-2 text-sm text-charcoal">Tax and shipping calculated server-side.</p>
        </div>
      </aside>
    </main>
  );
}
