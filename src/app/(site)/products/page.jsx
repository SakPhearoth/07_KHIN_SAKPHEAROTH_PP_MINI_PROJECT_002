"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import ShopCardComponent from "@/components/shop/ShopCardComponent";
import { getAllProducts } from "@/service/product.service";
import FilterSidebar from "@/components/shop/FilterSidebar";
import { getAllCategories } from "@/service/category.service";

export default function ProductsPage() {
  const { data: session } = useSession();

  const [products, setProducts] = useState([]);
  const [price, setPrice] = useState(300);
  const [checkedCats, setCheckedCats] = useState([]);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    if (!session?.user?.token) return;

    const fetchCategories = async () => {
      const data = await getAllCategories(session.user.token);
      setCategories(data || []);
    };

    fetchCategories();
  }, [session]);

  useEffect(() => {
    if (!session?.user?.token) return;

    const fetchProducts = async () => {
      const data = await getAllProducts(session.user.token);
      setProducts(data || []);
    };

    fetchProducts();
  }, [session]);

  // map categoryId -> category name
  const getCategoryName = (id) => {
    const found = categories.find((c) => c.categoryId === id);
    return found?.name || "Product";
  };

  const filteredProducts = products.filter((p) => {
    const priceMatch = (p.price ?? 0) <= price;

    const categoryMatch =
      checkedCats.length === 0 || checkedCats.includes(p.categoryId);

    return priceMatch && categoryMatch;
  });

  return (
    <div className="max-w-7xl mx-auto px-6 py-10 flex gap-6">
      <FilterSidebar
        price={price}
        setPrice={setPrice}
        checkedCats={checkedCats}
        setCheckedCats={setCheckedCats}
      />

      <div className="flex-1">
        {filteredProducts.length === 0 ? (
          <p className="text-gray-500">
            {session ? "No products found" : "Please login first"}
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ShopCardComponent
                key={product.productId}
                product={product}
                categoryName={getCategoryName(product.categoryId)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
