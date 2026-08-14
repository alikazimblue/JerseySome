import type { Product, Review } from "./types";

const shirtA = "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=85";
const shirtB = "https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&w=1200&q=85";
const shirtC = "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=1200&q=85";
const shirtD = "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=1200&q=85";
const shirtE = "https://images.unsplash.com/photo-1622445275576-721325763afe?auto=format&fit=crop&w=1200&q=85";
const shirtF = "https://images.unsplash.com/photo-1581655353564-df123a1eb820?auto=format&fit=crop&w=1200&q=85";

export const products: Product[] = [
  {
    id: "pima-crew-001",
    slug: "pima-crew-tee",
    title: "Essential Pima Tee",
    description: "A dense, silky everyday tee cut from long-staple organic cotton with reinforced neck ribbing.",
    basePrice: 24.99,
    originalPrice: 65,
    category: "Essential Tees",
    fit: "Regular",
    fabric: "Organic Cotton",
    sizes: ["XS", "S", "M", "L", "XL", "2XL", "3XL"],
    colors: [
      { name: "White", hex: "#FFFFFF", imageUrl: shirtA },
      { name: "Charcoal", hex: "#222222", imageUrl: shirtF },
      { name: "Cobalt", hex: "#2247A8", imageUrl: shirtB }
    ],
    inventory: { XS: 12, S: 21, M: 40, L: 34, XL: 18, "2XL": 10, "3XL": 8 },
    averageRating: 4.8,
    reviewCount: 1224,
    featured: true,
    bestSellingRank: 1,
    newestRank: 5,
    images: [shirtA, shirtF, shirtB]
  },
  {
    id: "oxford-002",
    slug: "custom-varsity-jersey",
    title: "Custom Varsity Jersey",
    description: "A polished lifestyle jersey with breathable structure, refined trim, and custom-ready detailing.",
    basePrice: 34.99,
    originalPrice: 89,
    category: "Custom Jerseys",
    fit: "Slim",
    fabric: "Performance Knit",
    sizes: ["XS", "S", "M", "L", "XL", "2XL"],
    colors: [
      { name: "Sky", hex: "#B7D8F2", imageUrl: shirtC },
      { name: "White", hex: "#F8F8F5", imageUrl: shirtD }
    ],
    inventory: { XS: 8, S: 17, M: 25, L: 23, XL: 11, "2XL": 6 },
    averageRating: 4.9,
    reviewCount: 846,
    featured: true,
    bestSellingRank: 2,
    newestRank: 2,
    images: [shirtC, shirtD]
  },
  {
    id: "linen-003",
    slug: "weekend-linen-shirt",
    title: "Weekend Casual Fit",
    description: "Airy cotton-linen apparel with a relaxed drape, garment washed for the already-loved feel.",
    basePrice: 32.99,
    originalPrice: 78,
    category: "Casual Fits",
    fit: "Relaxed",
    fabric: "Linen Cotton",
    sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
    colors: [
      { name: "Sand", hex: "#D8CFB8", imageUrl: shirtE },
      { name: "Black", hex: "#111111", imageUrl: shirtB }
    ],
    inventory: { S: 13, M: 26, L: 31, XL: 20, "2XL": 9, "3XL": 4 },
    averageRating: 4.7,
    reviewCount: 534,
    featured: true,
    bestSellingRank: 3,
    newestRank: 1,
    images: [shirtE, shirtB]
  },
  {
    id: "oversized-004",
    slug: "heavyweight-oversized-tee",
    title: "Premium Blend Oversized Tee",
    description: "Structured 240gsm cotton jersey blend with drop shoulders, a boxy shape, and premium recovery.",
    basePrice: 27.99,
    originalPrice: 72,
    category: "Premium Blends",
    fit: "Relaxed",
    fabric: "Heavy Cotton",
    sizes: ["XS", "S", "M", "L", "XL", "2XL"],
    colors: [
      { name: "Washed Black", hex: "#1F1F1F", imageUrl: shirtF },
      { name: "Natural", hex: "#EFE9DA", imageUrl: shirtA }
    ],
    inventory: { XS: 7, S: 19, M: 33, L: 28, XL: 15, "2XL": 8 },
    averageRating: 4.8,
    reviewCount: 681,
    featured: true,
    bestSellingRank: 4,
    newestRank: 3,
    images: [shirtF, shirtA]
  }
];

export const reviews: Review[] = [
  {
    id: "r-1",
    productId: "pima-crew-001",
    userId: "demo-1",
    reviewerName: "Maya R.",
    rating: 5,
    verifiedPurchaser: true,
    text: "The fabric feels like my expensive tees, but I bought three for less than one mall brand shirt.",
    imageAttachments: [shirtA],
    createdAt: "2026-05-04T12:00:00.000Z"
  },
  {
    id: "r-2",
    productId: "oxford-002",
    userId: "demo-2",
    reviewerName: "Daniel K.",
    rating: 5,
    verifiedPurchaser: true,
    text: "Sharp collar, no weird pulling at the buttons, and it still looks clean after a long workday.",
    imageAttachments: [shirtC],
    createdAt: "2026-06-18T12:00:00.000Z"
  },
  {
    id: "r-3",
    productId: "linen-003",
    userId: "demo-3",
    reviewerName: "Aisha N.",
    rating: 5,
    verifiedPurchaser: true,
    text: "Lightweight without feeling flimsy. The relaxed fit is exactly right for summer.",
    imageAttachments: [shirtE],
    createdAt: "2026-07-02T12:00:00.000Z"
  }
];

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function money(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD"
  }).format(value);
}
