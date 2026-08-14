"use server";

import { getAdminDb } from "@/lib/firebase-admin";

export async function syncUserProfile(uid: string, email: string, displayName: string) {
  if (!process.env.FIREBASE_PROJECT_ID || !process.env.FIREBASE_CLIENT_EMAIL || !process.env.FIREBASE_PRIVATE_KEY) {
    return {
      ok: false,
      message: "Firebase Admin credentials are not configured."
    };
  }

  const userRef = getAdminDb().collection("users").doc(uid);
  const snapshot = await userRef.get();

  if (!snapshot.exists) {
    await userRef.set({
      email,
      displayName,
      defaultShippingAddresses: [],
      orderHistoryIds: [],
      themePreference: "system",
      wishlistProductIds: [],
      createdAt: new Date().toISOString()
    });
  }

  return { ok: true };
}
