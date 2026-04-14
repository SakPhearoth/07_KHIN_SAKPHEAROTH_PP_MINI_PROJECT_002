import { create } from "zustand";

export const useCart = create((set) => ({
  items: [],

  addToCart: (product) =>
    set((state) => {
      const existing = state.items.find(
        (item) => item.productId === product.productId
      );

      if (existing) {
        return {
          items: state.items.map((item) =>
            item.productId === product.productId
              ? { ...item, quantity: item.quantity + 1 }
              : item
          ),
        };
      }

      return {
        items: [...state.items, { ...product, quantity: 1 }],
      };
    }),

  increase: (id) =>
    set((state) => ({
      items: state.items.map((item) =>
        item.productId === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ),
    })),

  decrease: (id) =>
    set((state) => ({
      items: state.items
        .map((item) =>
          item.productId === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0),
    })),

  remove: (id) =>
    set((state) => ({
      items: state.items.filter((item) => item.productId !== id),
    })),

  clearCart: () => set({ items: [] }),
}));