"use client";

import { useEffect, useState } from "react";
import ProductCardComponent from "@/components/ProductCardComponent";
import CreateProductModal from "./CreateProductModal";
import { getAllProducts } from "@/service/product.service";
import FilterSidebar from "@/components/shop/FilterSidebar";
import { useSession } from "next-auth/react";

export default function ManageProductsPage() {
  const { data: session } = useSession(); // ✅ FIX

  const [products, setProducts] = useState([]);
  const [open, setOpen] = useState(false);
  const [sort, setSort] = useState("asc");
  const [price, setPrice] = useState(300);
  const [checkedCats, setCheckedCats] = useState([]);

  // ✅ FETCH PRODUCTS (CLEAN)
  useEffect(() => {
    if (!session?.user?.token) return;

    const fetchProducts = async () => {
      const data = await getAllProducts(session.user.token);
      setProducts(data || []);
    };

    fetchProducts();
  }, [session]);

  // ✅ FILTER
  const filteredProducts = products.filter((p) => {
    const priceMatch = (p.price ?? 0) <= price;

    const categoryMatch =
      checkedCats.length === 0 || checkedCats.includes(p.categoryId);

    return priceMatch && categoryMatch;
  });

  // ✅ SORT
  const sortedProducts = [...filteredProducts].sort((a, b) =>
    sort === "asc"
      ? (a.productName || "").localeCompare(b.productName || "")
      : (b.productName || "").localeCompare(a.productName || ""),
  );

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      {/* Header */}
      <div className="flex justify-between items-start mb-8">
        <div>
          <h1 className="text-3xl font-semibold">Manage Products</h1>
          <p className="text-gray-500 mt-1 text-sm">
            Create, update, and delete products.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <select
            className="rounded-full border px-4 py-2 text-sm"
            value={sort}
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

      {/* MAIN */}
      <div className="flex gap-6">
        {/* SIDEBAR */}
        <FilterSidebar
          price={price}
          setPrice={setPrice}
          checkedCats={checkedCats}
          setCheckedCats={setCheckedCats}
        />

        {/* PRODUCTS */}
        <div className="flex-1 rounded-2xl border border-gray-200 p-6">
          <h2 className="font-semibold mb-4">Products</h2>

          {sortedProducts.length === 0 ? (
            <p className="text-gray-500 text-sm">No products found</p>
          ) : (
            <div className="grid grid-cols-3 gap-6">
              {sortedProducts.map((product) => (
                <ProductCardComponent
                  key={product.productId}
                  product={product}
                  isManage={true}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      <CreateProductModal open={open} setOpen={setOpen} />
    </div>
  );
}
