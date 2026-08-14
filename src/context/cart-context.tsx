"use client";

import { createContext, useContext, useMemo, useState } from "react";
import type { CartItem } from "@/lib/types";

interface CartContextValue {
  items: CartItem[];
  isOpen: boolean;
  addItem: (item: CartItem) => void;
  removeItem: (productId: string, size: string, color: string) => void;
  setQuantity: (productId: string, size: string, color: string, quantity: number) => void;
  openCart: () => void;
  closeCart: () => void;
  subtotal: number;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  const subtotal = useMemo(() => items.reduce((sum, item) => sum + item.price * item.quantity, 0), [items]);

  function addItem(nextItem: CartItem) {
    setItems((current) => {
      const found = current.find(
        (item) => item.productId === nextItem.productId && item.size === nextItem.size && item.color === nextItem.color
      );

      if (!found) {
        return [...current, nextItem];
      }

      return current.map((item) =>
        item === found ? { ...item, quantity: item.quantity + nextItem.quantity } : item
      );
    });
    setIsOpen(true);
  }

  function removeItem(productId: string, size: string, color: string) {
    setItems((current) => current.filter((item) => !(item.productId === productId && item.size === size && item.color === color)));
  }

  function setQuantity(productId: string, size: string, color: string, quantity: number) {
    if (quantity < 1) {
      removeItem(productId, size, color);
      return;
    }

    setItems((current) =>
      current.map((item) =>
        item.productId === productId && item.size === size && item.color === color ? { ...item, quantity } : item
      )
    );
  }

  return (
    <CartContext.Provider
      value={{
        items,
        isOpen,
        addItem,
        removeItem,
        setQuantity,
        openCart: () => setIsOpen(true),
        closeCart: () => setIsOpen(false),
        subtotal
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }

  return context;
}
