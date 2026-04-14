import { create } from "zustand";
import { v4 as uuidv4 } from "uuid";
import { products } from "@/data/mockData";

export const useProductStore = create((set) => ({
    // products: [
    //   {
    //     productId: uuidv4(),
    //     productName: "Tea-Trica BHA Foam",
    //     price: 100,
    //     imageUrl: "https://via.placeholder.com/300",
    //   },
    // ],
  products: [],

  addProduct: (product) =>
    set((state) => ({
      products: [
        ...state.products,
        {
          ...product,
          productId: crypto.randomUUID(),
        },
      ],
    })),

  deleteProduct: (id) =>
    set((state) => ({
      products: state.products.filter((p) => p.productId !== id),
    })),

  updateProduct: (updatedProduct) =>
    set((state) => ({
      products: state.products.map((p) =>
        p.productId === updatedProduct.productId ? updatedProduct : p,
      ),
    })),
}));
