"use client";

import { useCart } from "@/store/cartStore";
import Image from "next/image";
import Link from "next/link";

export default function CartPage() {
  const { items, increase, decrease, remove, clearCart } = useCart();

  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-semibold text-gray-900 mb-2">Your cart</h1>
      <p className="text-gray-500 text-sm mb-6">
        Cart is stored in memory for this visit — refreshing the page clears it.
      </p>

      {items.length === 0 ? (
        <div className="border rounded-2xl p-10 text-center">
          <p className="text-medium font-medium text-gray-900 mb-2">
            Your cart is empty
          </p>
          <p className="text-small text-gray-600 mb-2">
            Open a product, set quantity, then tap "Add to cart".
          </p>
          <Link
            href="/products"
            className="inline-block mt-3 rounded-full bg-gray-900 px-5 py-2 text-sm text-white"
          >
            Shop products
          </Link>
        </div>
      ) : (
        <>
          <p className="text-sm text-gray-500 mb-4">
            {items.length} product in cart
          </p>

          {/* ITEMS */}
          <div className="space-y-4">
            {items.map((item) => (
              <div
                key={`${item.productId}-${item.selectedColor}-${item.selectedSize}`}
                className="flex items-center justify-between rounded-2xl border p-4 shadow-sm"
              >
                {/* LEFT */}
                <div className="flex items-center gap-4">
                  <div className="relative h-16 w-16 rounded-lg bg-gray-100 overflow-hidden">
                    {item.imageUrl ? (
                      <Image
                        src={item.imageUrl}
                        alt={item.productName}
                        fill
                        className="object-cover"
                      />
                    ) : (
                      <div className="flex items-center justify-center h-full text-gray-400 text-xs">
                        No image
                      </div>
                    )}
                  </div>

                  <div>
                    <p className="font-medium text-gray-900">
                      {item.productName}
                    </p>

                    {/* show variant */}
                    <p className="text-xs text-gray-500">
                      {item.selectedColor} • {item.selectedSize}
                    </p>

                    <p className="text-sm text-gray-900 font-semibold">
                      ${item.price} each
                    </p>
                  </div>
                </div>

                {/* RIGHT */}
                <div className="flex items-center gap-6">
                  {/* quantity */}
                  <div className="flex items-center gap-3 rounded-full border px-3 py-1">
                    <button
                      onClick={() => decrease(item.productId)}
                      className="text-gray-500"
                    >
                      −
                    </button>

                    <span className="font-medium">{item.quantity}</span>

                    <button
                      onClick={() => increase(item.productId)}
                      className="text-gray-500"
                    >
                      +
                    </button>
                  </div>

                  {/* price */}
                  <div className="text-right">
                    <p className="font-semibold text-gray-900">
                      ${item.price * item.quantity}
                    </p>

                    <button
                      onClick={() => remove(item.productId)}
                      className="text-sm text-red-500"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* SUMMARY */}
          <div className="mt-6 rounded-2xl border p-6">
            <div className="flex justify-between mb-2">
              <p className="text-gray-600">Subtotal</p>
              <p className="font-semibold">${subtotal}</p>
            </div>

            <p className="text-sm text-gray-400 mb-4">
              Tax and shipping calculated at checkout (demo).
            </p>

            <button className="w-full rounded-full bg-gray-800 py-3 text-white font-medium">
              Checkout
            </button>

            <button
              onClick={clearCart}
              className="mt-3 w-full rounded-full bg-gray-100 py-3 font-medium text-gray-900 hover:bg-gray-200"
            >
              Clear cart
            </button>
          </div>
        </>
      )}
    </div>
  );
}
