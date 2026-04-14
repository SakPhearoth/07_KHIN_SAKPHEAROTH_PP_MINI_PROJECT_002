"use client";

import { useState, useEffect } from "react";

const QUICK_OPTIONS = [
  { label: "Under $50", value: 50 },
  { label: "Under $100", value: 100 },
  { label: "Under $150", value: 150 },
  { label: "All prices", value: 300 },
];

export default function FilterSidebar() {
  const [price, setPrice] = useState(300);
  const [activeQuick, setActiveQuick] = useState(null);
  const [checkedCats, setCheckedCats] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setLoading(true);
        setError(null);

        const res = await fetch("/api/categories");

        if (!res.ok) throw new Error("Failed");

        const data = await res.json();

        setCategories(data.payload || []);
      } catch (err) {
        console.error(err);
        setError("Cannot load categories");
      } finally {
        setLoading(false);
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
    <div className="w-[260px] rounded-2xl border border-gray-200 p-5 bg-white shadow-sm font-sans">
      <div className="flex justify-between items-center mb-5">
        <h3 className="text-[15px] font-semibold text-gray-900">Filters</h3>
        <button
          onClick={reset}
          className="text-[13px] text-gray-700 border border-gray-300 rounded-full px-3 py-1 hover:bg-gray-50 transition"
        >
          Reset filters
        </button>
      </div>

      <div className="mb-5">
        <p className="text-[10px] font-semibold tracking-widest text-gray-400 uppercase mb-2">
          Price Range
        </p>
        <p className="text-[15px] font-medium text-gray-900 mb-2">
          $0 – ${price}
          {price >= 300 && (
            <span className="text-gray-400 font-normal text-sm">
              (no limit)
            </span>
          )}
        </p>

        <input
          type="range"
          min="0"
          max="300"
          value={price}
          onChange={(e) => handleSlider(e.target.value)}
          className="w-full accent-gray-900 h-[3px]"
        />

        <div className="flex justify-between text-[11px] text-gray-400 mt-1">
          <span>$0</span>
          <span>$300</span>
        </div>
      </div>

      <div className="mb-5">
        <p className="text-[10px] font-semibold tracking-widest text-gray-400 uppercase mb-2">
          Quick Select
        </p>

        <div className="grid grid-cols-2 gap-2">
          {QUICK_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              onClick={() => handleQuick(opt.value)}
              className={`text-[12.5px] border rounded-xl py-2 px-2 transition ${
                activeQuick === opt.value
                  ? "bg-gray-900 text-white border-gray-900"
                  : "bg-white text-gray-800 border-gray-300 hover:bg-gray-50"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="text-[10px] font-semibold tracking-widest text-gray-400 uppercase mb-1">
          Categories
        </p>

        {loading && (
          <p className="text-[13px] text-gray-400 py-2">
            Loading categories...
          </p>
        )}

        {error && <p className="text-[13px] text-red-400 py-2">{error}</p>}

        {!loading &&
          !error &&
          categories.map((cat) => (
            <div
              key={cat.categoryId}
              className="flex items-center justify-between py-2 border-b border-gray-100 last:border-none"
            >
              <div
                className="flex items-center gap-2 cursor-pointer"
                onClick={() => toggleCat(cat.categoryId)}
              >
                <div
                  className={`w-4 h-4 rounded border flex items-center justify-center ${
                    checkedCats.includes(cat.categoryId)
                      ? "bg-gray-900 border-gray-900"
                      : "border-gray-300"
                  }`}
                >
                  {checkedCats.includes(cat.categoryId) && (
                    <div className="w-2 h-2 bg-white rounded-sm" />
                  )}
                </div>

                <span className="text-[13.5px] text-gray-800 capitalize">
                  {cat.name}
                </span>
              </div>
            </div>
          ))}

        {!loading && !error && (
          <p className="text-[11px] text-gray-400 mt-2">
            Select none to include all categories.
          </p>
        )}
      </div>
    </div>
  );
}
