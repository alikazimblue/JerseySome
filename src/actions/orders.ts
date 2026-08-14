"use server";

import { getAdminDb } from "@/lib/firebase-admin";
import type { CartItem, ShippingAddress } from "@/lib/types";

interface CreateOrderInput {
  userId?: string;
  guestEmail?: string;
  items: CartItem[];
  shippingAddress: ShippingAddress;
  coupon?: string;
}

export async function createOrder(input: CreateOrderInput) {
  if (!process.env.FIREBASE_PROJECT_ID || !process.env.FIREBASE_CLIENT_EMAIL || !process.env.FIREBASE_PRIVATE_KEY) {
    return {
      ok: false,
      message: "Checkout is not connected yet. Add Firebase Admin service-account credentials to .env.local."
    };
  }

  if (!input.userId && !input.guestEmail) {
    return { ok: false, message: "Sign in or enter an email to continue." };
  }

  if (!input.items.length) {
    return { ok: false, message: "Your cart is empty." };
  }

  const subtotal = input.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const tax = Number((subtotal * 0.0825).toFixed(2));
  const shippingCost = subtotal >= 50 ? 0 : 6.95;

  const order = {
    userId: input.userId ?? null,
    guestEmail: input.guestEmail ?? null,
    items: input.items,
    subtotal,
    tax,
    shippingCost,
    status: "pending",
    shippingAddress: input.shippingAddress,
    paymentIntentId: null,
    timestamp: new Date().toISOString()
  };

  const doc = await getAdminDb().collection("orders").add(order);

  return { ok: true, orderId: doc.id };
}

export async function verifyInventory(items: CartItem[]) {
  const unavailable = items.filter((item) => item.quantity < 1);

  if (unavailable.length) {
    return {
      ok: false,
      message: "One or more selected quantities are unavailable."
    };
  }

  return { ok: true };
}
