"use client";

import { useState } from "react";
import { useProductStore } from "@/store/productStore";
import { createProductService } from "@/service/product.service";
import toast from "react-hot-toast";
import { useSession } from "next-auth/react";

const COLORS = ["green", "gray", "red", "blue", "white"];
const SIZES = ["s", "m", "l", "xl", "xxl", "xxxl"];

export default function CreateProductModal({ open, setOpen }) {
  const { data: session } = useSession();
  //   const { addProduct } = useProductStore();

  const [form, setForm] = useState({
    productName: "",
    price: "",
    category: "",
    imageUrl: "",
    colors: [],
    sizes: [],
    description: "",
  });

  //   if (!open) return null;

  const toggleValue = (field, value) => {
    setForm((prev) => {
      const exists = prev[field].includes(value);
      return {
        ...prev,
        [field]: exists
          ? prev[field].filter((v) => v !== value)
          : [...prev[field], value],
      };
    });
  };

  const handleSubmit = async () => {
    console.log("SESSION:", session);
    console.log("TOKEN:", session?.user?.token);
    if (!form.productName || !form.price || !form.category) {
      toast.error("Please fill all required fields");
      return;
    }

    const payload = {
      name: form.productName.trim(),
      price: Number(form.price),
      imageUrl: form.imageUrl || "",
      description: form.description || "",
      colors: form.colors.length > 0 ? form.colors : [],
      sizes: form.sizes.length > 0 ? form.sizes : [],
      categoryId: form.category,
    };

    console.log("PAYLOAD:", payload);

    const res = await createProductService(payload, session?.user?.token);

    if (!res) {
      toast.error("Create failed");
      return;
    }

    toast.success("Product created");

    setOpen(false);
    window.location.reload();
  };

  return (
    <div
      className={`fixed inset-0 z-[9999] flex items-center justify-center ${
        open ? "bg-black/30" : "hidden"
      }`}
    >
      <div className="bg-white w-[600px] rounded-2xl p-6 space-y-5">
        {/* Header */}
        <div className="flex justify-between items-center">
          <h2 className="text-lg font-semibold">Create product</h2>
          <button onClick={() => setOpen(false)}>✕</button>
        </div>

        {/* Inputs */}
        <div className="grid grid-cols-2 gap-4">
          <input
            placeholder="Name"
            className="border p-2 rounded"
            onChange={(e) => setForm({ ...form, productName: e.target.value })}
          />

          <input
            placeholder="Price"
            className="border p-2 rounded"
            onChange={(e) => setForm({ ...form, price: e.target.value })}
          />

          <input
            placeholder="Category"
            className="border p-2 rounded col-span-1"
            onChange={(e) => setForm({ ...form, category: e.target.value })}
          />

          <input
            placeholder="Image URL"
            className="border p-2 rounded col-span-1"
            onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
          />
        </div>

        {/* Colors */}
        <div>
          <p className="text-sm mb-2">Colors</p>
          <div className="flex flex-wrap gap-2">
            {COLORS.map((c) => (
              <button
                type="button"
                key={c}
                onClick={() => toggleValue("colors", c)}
                className={`px-3 py-1 rounded-full border ${
                  form.colors.includes(c) ? "bg-lime-400" : ""
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* Sizes */}
        <div>
          <p className="text-sm mb-2">Sizes</p>
          <div className="flex flex-wrap gap-2">
            {SIZES.map((s) => (
              <button
                type="button"
                key={s}
                onClick={() => toggleValue("sizes", s)}
                className={`px-3 py-1 rounded-full border ${
                  form.sizes.includes(s) ? "bg-lime-400" : ""
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Description */}
        <textarea
          placeholder="Description..."
          className="w-full border rounded p-2"
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />

        {/* Actions */}
        <div className="flex justify-end gap-3">
          <button onClick={() => setOpen(false)}>Cancel</button>
          <button
            type="button"
            onClick={handleSubmit}
            className="bg-lime-400 px-5 py-2 rounded-full font-semibold"
          >
            Create product
          </button>
        </div>
      </div>
    </div>
  );
}
