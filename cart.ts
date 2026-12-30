"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartItem, MenuItem } from "@/lib/data";
import { calculateLineTotal, TAX_RATE } from "@/lib/data";

interface CartState {
  items: CartItem[];
  addItem: (
    menuItem: MenuItem,
    quantity: number,
    selectedCustomizations: Record<string, string[]>,
    specialInstructions?: string
  ) => void;
  updateQuantity: (index: number, quantity: number) => void;
  removeItem: (index: number) => void;
  clearCart: () => void;
  subtotal: () => number;
  tax: () => number;
  total: () => number;
  itemCount: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (menuItem, quantity, selectedCustomizations, specialInstructions) => {
        const lineTotal = calculateLineTotal(
          menuItem,
          quantity,
          selectedCustomizations
        );
        set((state) => ({
          items: [
            ...state.items,
            {
              menuItem,
              quantity,
              selectedCustomizations,
              specialInstructions,
              lineTotal,
            },
          ],
        }));
      },
      updateQuantity: (index, quantity) => {
        if (quantity < 1) {
          get().removeItem(index);
          return;
        }
        set((state) => {
          const items = [...state.items];
          const item = items[index];
          if (!item) return state;
          items[index] = {
            ...item,
            quantity,
            lineTotal: calculateLineTotal(
              item.menuItem,
              quantity,
              item.selectedCustomizations
            ),
          };
          return { items };
        });
      },
      removeItem: (index) => {
        set((state) => ({
          items: state.items.filter((_, i) => i !== index),
        }));
      },
      clearCart: () => set({ items: [] }),
      subtotal: () =>
        get().items.reduce((sum, item) => sum + item.lineTotal, 0),
      tax: () => Math.round(get().subtotal() * TAX_RATE * 100) / 100,
      total: () => Math.round((get().subtotal() + get().tax()) * 100) / 100,
      itemCount: () =>
        get().items.reduce((sum, item) => sum + item.quantity, 0),
    }),
    {
      name: "trendy-eats-cart",
    }
  )
);
