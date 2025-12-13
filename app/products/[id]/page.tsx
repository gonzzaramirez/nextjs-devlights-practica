"use client";

import { useFetch } from "@/hooks/useFetch";
import { Product } from "@/types/products";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useCart } from "@/hooks/useCart";

export default function ProductDetailPage() {
  const params = useParams();
  const productId = params.id as string;
  const { addToCart } = useCart();

  const {
    data: product,
    loading,
    error,
  } = useFetch<Product>(`https://fakestoreapi.com/products/${productId}`);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="h-20 w-20 animate-spin rounded-full border-4 border-b-8 border-gray-300 border-b-gray-800" />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-2xl font-bold text-red-600 mb-4">
            Error al cargar el producto
          </h1>
          <p className="text-gray-600 mb-6">
            {error?.message || "Producto no encontrado"}
          </p>
          <Link
            href="/"
            className="inline-block px-6 py-2 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700 transition-colors"
          >
            Volver a productos
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <Link
          href="/"
          className="inline-flex items-center text-cyan-600 hover:text-cyan-800 mb-4 transition-colors border-2 rounded-md px-4 py-2"
        >
          Volver a productos
        </Link>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="relative w-full aspect-square bg-gray-100 rounded-lg overflow-hidden">
            <Image
              src={product.image}
              alt={product.title}
              fill
              className="object-contain p-4"
              priority
            />
          </div>

          <div className="space-y-4">
            <p className="text-sm text-gray-500 uppercase tracking-wide">
              {product.category}
            </p>

            <h1 className="text-3xl font-bold text-gray-900">
              {product.title}
            </h1>

            <div className="flex items-center gap-4">
              <span className="text-4xl font-bold text-gray-900">
                ${product.price}
              </span>
              <div className="flex items-center gap-2 text-yellow-500">
                <span className="text-xl">⭐</span>
                <span className="text-gray-700 font-semibold">
                  {product.rating.rate}
                </span>
                <span className="text-sm text-gray-500">
                  ({product.rating.count} reseñas)
                </span>
              </div>
            </div>

            <div className="pt-4 border-t border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900 mb-2">
                Descripción
              </h2>
              <p className="text-gray-700 leading-relaxed">
                {product.description}
              </p>
            </div>

            <div className="pt-4">
              <button
                onClick={() => product && addToCart(product)}
                className="w-full py-3 bg-cyan-600 text-white font-semibold rounded-lg hover:bg-cyan-700 transition-colors cursor-pointer"
              >
                Agregar al carrito
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
