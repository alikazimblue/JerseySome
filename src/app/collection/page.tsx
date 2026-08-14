import { Suspense } from "react";
import { CatalogGrid } from "@/components/catalog/catalog-grid";
import { products } from "@/lib/products";
import Loading from "@/app/loading";

export default function CollectionPage() {
  return (
    <Suspense fallback={<Loading />}>
      <CatalogGrid products={products} />
    </Suspense>
  );
}
