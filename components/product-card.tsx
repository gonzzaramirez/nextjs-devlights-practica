"use client";

import { Product } from "@/types/products";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/hooks/useCart";

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
  };

  return (
    <Link href={`/products/${product.id}`}>
      <div className="bg-gray-100 rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow cursor-pointer">
        <div className="relative w-full h-48 bg-gray-200">
          <Image
            src={product.image}
            alt={product.title}
            fill
            className="object-cover"
          />
        </div>
        <div className="p-4">
          <p className="text-xs text-gray-500 uppercase mb-1">
            {product.category}
          </p>
          <h2 className="text-lg font-semibold text-gray-800 mb-2 line-clamp-2">
            {product.title}
          </h2>

          <div className="flex items-center justify-between mb-3">
            <span className="text-xl font-bold text-gray-900">
              ${product.price}
            </span>
            <span className="text-sm text-gray-500">
              ⭐ {product.rating.rate} ({product.rating.count})
            </span>
          </div>

          <button
            onClick={handleAddToCart}
            className="w-full py-2 bg-cyan-600 text-white font-semibold rounded-lg hover:bg-cyan-700 transition-colors cursor-pointer"
          >
            Agregar al carrito
          </button>
        </div>
      </div>
    </Link>
  );
}
