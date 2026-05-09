"use client";

import { X, Plus, Minus, ShoppingBag, Trash2 } from "lucide-react";
import Link from "next/link";
import { useCartStore } from "@/lib/store";

export default function CartSheet() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, totalPrice } =
    useCartStore();

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 z-50 animate-in fade-in duration-300"
        onClick={closeCart}
      />

      {/* Sheet */}
      <div className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-white z-50 shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-stone-100">
          <div className="flex items-center gap-3">
            <ShoppingBag size={20} className="text-stone-700" />
            <h2 className="text-lg font-semibold text-stone-800">
              Your Cart ({items.length})
            </h2>
          </div>
          <button
            onClick={closeCart}
            className="p-2 -mr-2 text-stone-500 hover:text-stone-700 transition-colors"
            aria-label="Close cart"
          >
            <X size={20} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center px-6">
              <ShoppingBag size={48} className="text-stone-300 mb-4" />
              <p className="text-stone-500 mb-2">Your cart is empty</p>
              <p className="text-sm text-stone-400 mb-6">
                Discover our beautiful modest fashion collection
              </p>
              <button
                onClick={closeCart}
                className="px-6 py-2.5 bg-stone-900 text-white text-sm rounded-full hover:bg-stone-800 transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <div className="px-6 py-4 space-y-4">
              {items.map((item) => (
                <div
                  key={item.product.id}
                  className="flex gap-4 p-3 bg-stone-50 rounded-xl"
                >
                  <div className="w-20 h-24 bg-stone-200 rounded-lg overflow-hidden shrink-0">
                    <div
                      className="w-full h-full bg-cover bg-center"
                      style={{
                        backgroundImage: `url(${item.product.images[0]})`,
                      }}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-medium text-stone-800 line-clamp-2 leading-snug">
                      {item.product.name}
                    </h3>
                    <p className="text-xs text-stone-500 mt-1">
                      {item.selectedColor} / {item.selectedSize}
                    </p>
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center gap-2 bg-white rounded-full border border-stone-200">
                        <button
                          onClick={() =>
                            updateQuantity(
                              item.product.id,
                              item.quantity - 1
                            )
                          }
                          className="p-1.5 text-stone-500 hover:text-stone-700"
                          aria-label="Decrease quantity"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="text-sm font-medium text-stone-700 min-w-[20px] text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(
                              item.product.id,
                              item.quantity + 1
                            )
                          }
                          className="p-1.5 text-stone-500 hover:text-stone-700"
                          aria-label="Increase quantity"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-semibold text-stone-800">
                          ${(item.product.price * item.quantity).toFixed(2)}
                        </span>
                        <button
                          onClick={() => removeItem(item.product.id)}
                          className="p-1 text-stone-400 hover:text-rose-500 transition-colors"
                          aria-label="Remove item"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-stone-100 px-6 py-5 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-stone-500">Subtotal</span>
              <span className="text-lg font-semibold text-stone-800">
                ${totalPrice().toFixed(2)}
              </span>
            </div>
            <p className="text-xs text-stone-400">
              Shipping and taxes calculated at checkout
            </p>
            <Link
              href="/cart"
              onClick={closeCart}
              className="block w-full py-3.5 bg-stone-900 text-white text-center text-sm font-medium rounded-full hover:bg-stone-800 transition-colors"
            >
              View Cart & Checkout
            </Link>
            <button
              onClick={closeCart}
              className="block w-full py-3 text-stone-600 text-center text-sm font-medium hover:text-stone-900 transition-colors"
            >
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </>
  );
}
