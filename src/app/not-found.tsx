import { ButtonLink } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="grid min-h-[60vh] place-items-center px-4 text-center">
      <div>
        <h1 className="font-serif text-4xl font-bold">That style is not on the rack.</h1>
        <p className="mt-3 text-charcoal dark:text-moon/70">Browse the current Jerseysome collection for available apparel.</p>
        <ButtonLink href="/collection" className="mt-6">Shop Collection</ButtonLink>
      </div>
    </main>
  );
}
