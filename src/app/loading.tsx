export default function Loading() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="h-10 w-64 animate-pulse rounded-md bg-black/10" />
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index}>
            <div className="aspect-[4/5] animate-pulse rounded-md bg-black/10" />
            <div className="mt-4 h-5 w-3/4 animate-pulse rounded bg-black/10" />
            <div className="mt-2 h-4 w-1/2 animate-pulse rounded bg-black/10" />
          </div>
        ))}
      </div>
    </main>
  );
}
