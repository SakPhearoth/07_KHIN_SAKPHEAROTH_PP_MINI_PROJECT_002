"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import toast from "react-hot-toast";

export default function EditProductModal({ open, setOpen, product, onUpdate }) {
  const { data: session } = useSession();

  const [form, setForm] = useState({
    name: "",
    price: "",
    imageUrl: "",
    description: "",
  });

  useEffect(() => {
    if (product) {
      setForm({
        name: product.productName || product.name || "",
        price: product.price || "",
        imageUrl: product.imageUrl || "",
        description: product.description || "",
      });
    }
  }, [product]);

  if (!open) return null;

  const handleSubmit = async () => {
    if (!session?.user?.token) {
      toast.error("Unauthorized");
      return;
    }

    const res = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL}/products/${product.productId}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${session.user.token}`,
        },
        body: JSON.stringify({
          name: form.name,
          price: Number(form.price),
          imageUrl: form.imageUrl,
          description: form.description,
          colors: product.colors || [],
          sizes: product.sizes || [],
          categoryId: product.categoryId,
        }),
      },
    );

    if (!res.ok) {
      toast.error("Update failed");
      return;
    }

    const updated = await res.json();

    onUpdate(updated.payload); // update UI
    toast.success("Product updated");
    setOpen(false);
  };

  return (
    <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
      <div className="bg-white w-[500px] rounded-2xl p-6 space-y-4">
        <h2 className="text-lg font-semibold">Edit product</h2>

        <input
          className="border p-2 w-full rounded"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          placeholder="Name"
        />

        <input
          className="border p-2 w-full rounded"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
          placeholder="Price"
        />

        <input
          className="border p-2 w-full rounded"
          value={form.imageUrl}
          onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
          placeholder="Image URL"
        />

        <textarea
          className="border p-2 w-full rounded"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          placeholder="Description"
        />

        <div className="flex justify-end gap-3">
          <button onClick={() => setOpen(false)}>Cancel</button>
          <button
            onClick={handleSubmit}
            className="bg-blue-900 text-white px-4 py-2 rounded"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
