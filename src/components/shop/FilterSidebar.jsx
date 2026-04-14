"use client";

import { useEffect, useState } from "react";

const QUICK_OPTIONS = [
  { label: "Under $50", value: 50 },
  { label: "Under $100", value: 100 },
  { label: "Under $150", value: 150 },
  { label: "All prices", value: 300 },
];

export default function FilterSidebar({
  price,
  setPrice,
  checkedCats,
  setCheckedCats,
}) {
  const [activeQuick, setActiveQuick] = useState(null);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch("/api/categories");
        const data = await res.json();
        setCategories(data.payload || []);
      } catch {
        setCategories([]);
      }
    };

    fetchCategories();
  }, []);

  const handleSlider = (val) => {
    setPrice(Number(val));
    setActiveQuick(null);
  };

  const handleQuick = (val) => {
    setPrice(val);
    setActiveQuick(val);
  };

  const toggleCat = (id) => {
    setCheckedCats((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id],
    );
  };

  const reset = () => {
    setPrice(300);
    setActiveQuick(null);
    setCheckedCats([]);
  };

  return (
    <div className="w-[260px] rounded-2xl border border-gray-200 p-5 bg-white shadow-sm">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-5">
        <h3 className="text-sm font-semibold">Filters</h3>
        <button
          onClick={reset}
          className="text-xs border px-3 py-1 rounded-full"
        >
          Reset
        </button>
      </div>

      {/* PRICE */}
      <div className="mb-5">
        <p className="text-xs text-gray-400 mb-1">Price Range</p>
        <p className="text-sm font-medium mb-2">$0 – ${price}</p>

        <input
          type="range"
          min="0"
          max="300"
          value={price}
          onChange={(e) => handleSlider(e.target.value)}
          className="w-full"
        />
      </div>

      {/* QUICK */}
      <div className="mb-5">
        <p className="text-xs text-gray-400 mb-2">Quick Select</p>

        <div className="grid grid-cols-2 gap-2">
          {QUICK_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              onClick={() => handleQuick(opt.value)}
              className={`text-xs border rounded-xl py-2 ${
                activeQuick === opt.value ? "bg-black text-white" : "bg-white"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* CATEGORY */}
      <div>
        <p className="text-xs text-gray-400 mb-2">Categories</p>

        {categories.map((cat) => (
          <div
            key={cat.categoryId}
            onClick={() => toggleCat(cat.categoryId)}
            className="flex items-center gap-2 cursor-pointer py-1"
          >
            <input
              type="checkbox"
              checked={checkedCats.includes(cat.categoryId)}
              readOnly
            />
            <span className="text-sm capitalize">{cat.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
