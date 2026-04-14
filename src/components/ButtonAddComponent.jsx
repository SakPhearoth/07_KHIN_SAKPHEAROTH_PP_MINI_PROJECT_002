"use client";

import { Button } from "@heroui/react";
import { useCart } from "@/store/cartStore";
import toast from "react-hot-toast";

export default function ButtonAddComponent({ product }) {
  const { addToCart } = useCart();

  return (
    <Button
      isIconOnly
      aria-label="Add to cart"
      onPress={() => {
        addToCart({
          productId: product.productId,
          productName: product.productName,
          price: Number(product.price) || 0,
          imageUrl: product.imageUrl,
          selectedColor: "default",
          selectedSize: "default",
          quantity: 1,
        });
        toast.success(
          <div>
            <p className="font-semibold text-sm">Added To Cart</p>
            <p className="text-sm text-gray-400">
              {product.productName} is in your cart.
            </p>
          </div>,
          {
            position: "top-right",
            style: {
              background: "#111",
              color: "#fff",
              marginTop: "40px",
            },
          },
        );
      }}
      className="size-11 rounded-full bg-lime-400 text-xl font-light text-gray-900 shadow-sm transition hover:bg-lime-300 active:scale-95"
    >
      +
    </Button>
  );
}
