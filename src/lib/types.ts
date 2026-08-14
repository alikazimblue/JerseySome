export type ProductCategory = "Essential Tees" | "Custom Jerseys" | "Casual Fits" | "Premium Blends";
export type FitType = "Slim" | "Regular" | "Relaxed";
export type OrderStatus = "pending" | "paid" | "shipped" | "delivered";

export interface ColorOption {
  name: string;
  hex: string;
  imageUrl: string;
}

export interface Product {
  id: string;
  slug: string;
  title: string;
  description: string;
  basePrice: number;
  originalPrice: number;
  category: ProductCategory;
  fit: FitType;
  fabric: string;
  sizes: string[];
  colors: ColorOption[];
  inventory: Record<string, number>;
  averageRating: number;
  reviewCount: number;
  featured: boolean;
  bestSellingRank: number;
  newestRank: number;
  images: string[];
}

export interface CartItem {
  productId: string;
  slug: string;
  title: string;
  imageUrl: string;
  color: string;
  size: string;
  quantity: number;
  price: number;
  originalPrice: number;
}

export interface ShippingAddress {
  name: string;
  line1: string;
  line2?: string;
  city: string;
  region: string;
  postalCode: string;
  country: string;
}

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  defaultShippingAddresses: ShippingAddress[];
  orderHistoryIds: string[];
  createdAt: string;
}

export interface Order {
  id: string;
  userId?: string;
  guestEmail?: string;
  items: CartItem[];
  subtotal: number;
  tax: number;
  shippingCost: number;
  status: OrderStatus;
  shippingAddress: ShippingAddress;
  paymentIntentId?: string;
  timestamp: string;
}

export interface Review {
  id: string;
  productId: string;
  userId: string;
  reviewerName: string;
  rating: 1 | 2 | 3 | 4 | 5;
  verifiedPurchaser: boolean;
  text: string;
  imageAttachments: string[];
  createdAt: string;
}
