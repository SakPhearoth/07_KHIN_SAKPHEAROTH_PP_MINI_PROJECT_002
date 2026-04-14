"use client";

import { useState } from "react";
import { useProductStore } from "@/store/productStore";
import ProductCardComponent from "@/components/ProductCardComponent";
import CreateProductModal from "./CreateProductModal";

export default function ManageProductsPage() {
  const { products } = useProductStore();
  const [open, setOpen] = useState(false);
  const [sort, setSort] = useState("asc");

  const sortedProducts = [...products].sort((a, b) =>
    sort === "asc"
      ? a.productName.localeCompare(b.productName)
      : b.productName.localeCompare(a.productName)
  );

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      {/* Header */}
      <div className="flex justify-between items-start mb-8">
        <div>
          <h1 className="text-3xl font-semibold">Manage Products</h1>
          <p className="text-gray-500 mt-1 text-sm">
            Create, update, and delete products in this demo (local state only).
          </p>
        </div>

        <div className="flex items-center gap-3">
          <select
            className="rounded-full border px-4 py-2 text-sm"
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="asc">Name (A-Z)</option>
            <option value="desc">Name (Z-A)</option>
          </select>

          <button
            onClick={() => setOpen(true)}
            className="rounded-full bg-lime-400 px-5 py-2 text-sm font-semibold"
          >
            + Create product
          </button>
        </div>
      </div>

      {/* Card container */}
      <div className="rounded-2xl border border-gray-200 p-6">
        <h2 className="font-semibold mb-4">Products</h2>

        <div className="grid grid-cols-3 gap-6">
          {sortedProducts.map((product) => (
            <ProductCardComponent
              key={product.productId}
              product={product}
              isManage = {true}
            />
          ))}
        </div>
      </div>

      <CreateProductModal open={open} setOpen={setOpen} />
    </div>
  );
}