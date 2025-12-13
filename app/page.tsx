"use client";

import { useState } from "react";
import ProductList from "@/components/products-list";

export default function ProductsPage() {
  const [category, setCategory] = useState<string | undefined>(undefined);

  const categories = [
    { name: "Todos", value: undefined },
    { name: "Joyas", value: "jewelery" },
    { name: "Ropa", value: "men's clothing" },
    { name: "Electrónica", value: "electronics" },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Productos</h1>

      <div className="flex gap-2 mb-6 flex-wrap">
        {categories.map((cat) => (
          <button
            key={cat.value || "all"}
            onClick={() => setCategory(cat.value)}
            className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
              category === cat.value
                ? "bg-cyan-600 text-white"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      <ProductList category={category} />
    </div>
  );
}
