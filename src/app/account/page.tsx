"use client";

import { LogOut, Package, UserRound } from "lucide-react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/auth-context";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ui/theme-toggle";

export default function AccountPage() {
  const { user, loading, logOut } = useAuth();
  const router = useRouter();

  async function signOut() {
    await logOut();
    router.push("/");
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-gold">Jerseysome profile</p>
          <h1 className="mt-2 font-serif text-5xl font-bold">My Account</h1>
        </div>
        <ThemeToggle />
      </div>
      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        <section className="rounded-md border border-black/10 bg-white p-6 dark:border-white/10 dark:bg-night">
          <UserRound className="h-7 w-7" aria-hidden="true" />
          <h2 className="mt-4 text-xl font-bold">Profile</h2>
          <p className="mt-3 text-sm leading-7 text-charcoal dark:text-moon/70">
            {loading ? "Loading account..." : user?.email ?? "Sign in to sync your profile."}
          </p>
        </section>
        <section className="rounded-md border border-black/10 bg-white p-6 dark:border-white/10 dark:bg-night lg:col-span-2">
          <Package className="h-7 w-7" aria-hidden="true" />
          <h2 className="mt-4 text-xl font-bold">Order History</h2>
          <p className="mt-3 text-sm leading-7 text-charcoal dark:text-moon/70">Firestore-backed orders, saved wishlist, address book, and theme preference appear here.</p>
          <Button className="mt-6" variant="ghost" onClick={signOut}>
            <LogOut className="h-4 w-4" />
            Sign Out
          </Button>
        </section>
      </div>
    </main>
  );
}
