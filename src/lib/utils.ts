import type { Product } from "./types";

export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function savingsPercent(product: Product) {
  return Math.round(((product.originalPrice - product.basePrice) / product.originalPrice) * 100);
}

export function productJsonLd(product: Product) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    description: product.description,
    image: product.images,
    sku: product.id,
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: product.averageRating,
      reviewCount: product.reviewCount
    },
    offers: {
      "@type": "Offer",
      priceCurrency: "USD",
      price: product.basePrice,
      availability: "https://schema.org/InStock"
    }
  };
}
