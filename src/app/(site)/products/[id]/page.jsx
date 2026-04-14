"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { useSession } from "next-auth/react";
import Image from "next/image";
import { StarRow } from "@/components/ProductCardComponent";
import { useCart } from "@/store/cartStore";
import toast from "react-hot-toast";

export default function ProductDetailPage() {
  const { id } = useParams();
  const { data: session } = useSession();

  const [product, setProduct] = useState(null);
  const [selectedColor, setSelectedColor] = useState(null);
  const [selectedSize, setSelectedSize] = useState(null);
  const [qty, setQty] = useState(1);

  const { addToCart } = useCart();

  useEffect(() => {
    if (!session?.user?.token) return;

    const fetchProduct = async () => {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_BASE_URL}/products/${id}`,
        {
          headers: {
            Authorization: `Bearer ${session.user.token}`,
          },
        },
      );

      const data = await res.json();

      if (data?.payload) {
        setProduct(data.payload);
        setSelectedColor(data.payload.colors?.[0] || null);
        setSelectedSize(data.payload.sizes?.[0] || null);
      }
    };

    fetchProduct();
  }, [id, session]);

  if (!product) return <p className="p-10">Loading...</p>;

  return (
    <div className="max-w-7xl mx-auto px-6 py-10 grid md:grid-cols-2 gap-12">
      {/* LEFT IMAGE */}
      <div className="flex items-center justify-center bg-gray-100 rounded-2xl p-10">
        <div className="relative w-[350px] h-[450px]">
          <Image
            src={product.imageUrl}
            alt={product.name}
            fill
            className="object-contain"
          />
        </div>
      </div>

      {/* RIGHT CONTENT */}
      <div className="space-y-6">
        <h1 className="text-3xl font-semibold">{product.name}</h1>

        <StarRow rating={product.star ?? 4} />

        <p className="text-2xl font-semibold text-blue-900">${product.price}</p>

        {/* COLORS */}
        <div>
          <p className="text-sm font-medium mb-2">Choose a color</p>
          <div className="flex gap-2">
            {product.colors?.map((c) => (
              <button
                key={c}
                onClick={() => setSelectedColor(c)}
                className={`px-4 py-1 rounded-full text-sm capitalize ${
                  selectedColor === c
                    ? "bg-green-500 text-white"
                    : "border bg-white"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
          <p className="text-xs mt-1 text-gray-500">
            Selected: {selectedColor}
          </p>
        </div>

        {/* SIZES */}
        <div>
          <p className="text-sm font-medium mb-2">Choose a size</p>
          <div className="flex gap-2">
            {product.sizes?.map((s) => (
              <button
                key={s}
                onClick={() => setSelectedSize(s)}
                className={`w-10 h-10 rounded-full border flex items-center justify-center text-sm ${
                  selectedSize === s
                    ? "border-blue-500 text-blue-600"
                    : "text-gray-600"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* DESCRIPTION */}
        <p className="text-gray-600">{product.description}</p>

        {/* QUANTITY */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            className="w-10 h-10 border rounded"
          >
            -
          </button>

          <span>{qty}</span>

          <button
            onClick={() => setQty((q) => q + 1)}
            className="w-10 h-10 border rounded"
          >
            +
          </button>
        </div>

        {/* ADD TO CART */}
        <button
          onClick={() => {
            addToCart({
              productId: product.productId,
              productName: product.name,
              price: product.price,
              imageUrl: product.imageUrl,
              selectedColor,
              selectedSize,
              quantity: qty || 1,
            });

            toast.success("Added to cart", {
              position: "top-right",
              style: {
                background: "#111",
                color: "#fff",
                marginTop: "40px",
              },
            });
          }}
          className="w-full bg-blue-900 text-white py-3 rounded-xl font-medium hover:bg-blue-800 transition"
        >
          Add to cart
        </button>

        {/* EXTRA */}
        <div className="border rounded-xl p-4 text-sm text-gray-600">
          Free 30-day returns
        </div>
      </div>
    </div>
  );
}
