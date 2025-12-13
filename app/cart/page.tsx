"use client";

import { useCart } from "@/hooks/useCart";
import Image from "next/image";
import Link from "next/link";

export default function CartPage() {
  const { cart, removeFromCart, getTotalItems, clearCart } = useCart();
  const totalItems = getTotalItems();

  if (cart.length === 0) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">
            Carrito vacío
          </h1>
          <p className="text-gray-600 mb-6">No hay productos en tu carrito</p>
          <Link
            href="/"
            className="inline-block px-6 py-2 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700 transition-colors"
          >
            Ver productos
          </Link>
        </div>
      </div>
    );
  }

  const total = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">
          Carrito ({totalItems} {totalItems === 1 ? "producto" : "productos"})
        </h1>

        <div className="space-y-4 mb-8">
          {cart.map((item) => (
            <div
              key={item.product.id}
              className="bg-white border border-gray-200 rounded-lg p-4 flex items-center gap-4"
            >
              <div className="relative w-24 h-24 bg-gray-100 rounded-lg overflow-hidden ">
                <Image
                  src={item.product.image}
                  alt={item.product.title}
                  fill
                  className="object-contain p-2"
                />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-800 mb-1">
                  {item.product.title}
                </h3>
                <p className="text-sm text-gray-500 mb-2">
                  Cantidad: {item.quantity}
                </p>
                <p className="text-lg font-bold text-gray-900">
                  ${(item.product.price * item.quantity).toFixed(2)}
                </p>
              </div>
              <button
                onClick={() => removeFromCart(item.product.id)}
                className="px-4 py-2 bg-red-700 text-white rounded-lg hover:bg-red-900 transition-colors cursor-pointer"
              >
                Eliminar
              </button>
            </div>
          ))}
        </div>

        <div className="bg-gray-100 rounded-lg p-6">
          <div className="flex justify-between items-center mb-4">
            <span className="text-xl font-semibold text-gray-800">Total:</span>
            <span className="text-2xl font-bold text-gray-900">
              ${total.toFixed(2)}
            </span>
          </div>
          <button
            onClick={clearCart}
            className="w-full py-3 bg-cyan-600 text-white font-semibold rounded-lg hover:bg-cyan-700 transition-colors cursor-pointer"
          >
            Finalizar compra
          </button>
        </div>
      </div>
    </div>
  );
}
