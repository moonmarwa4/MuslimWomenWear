"use client";

import Link from "next/link";
import { useCartStore } from "@/lib/store";
import { Minus, Plus, Trash2, ShoppingBag, ArrowLeft, Truck } from "lucide-react";

export default function CartPage() {
  const { items, removeItem, updateQuantity, totalPrice, clearCart } =
    useCartStore();

  const subtotal = totalPrice();
  const shipping = subtotal >= 149 ? 0 : 9.99;
  const total = subtotal + shipping;

  if (items.length === 0) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center px-4">
          <ShoppingBag size={64} className="mx-auto text-stone-200 mb-6" />
          <h1
            className="text-3xl font-serif text-stone-800 mb-3"
            style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
          >
            Your Cart is Empty
          </h1>
          <p className="text-stone-400 mb-8 max-w-md mx-auto">
            Looks like you haven&apos;t added anything to your cart yet.
            Discover our beautiful collection of modest fashion.
          </p>
          <Link
            href="/collections/abayas"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-stone-900 text-white text-sm font-medium rounded-full hover:bg-stone-800 transition-colors"
          >
            Start Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 md:py-12">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1
              className="text-3xl font-serif text-stone-800"
              style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
            >
              Shopping Cart
            </h1>
            <p className="text-sm text-stone-400 mt-1">
              {items.length} item{items.length > 1 ? "s" : ""} in your cart
            </p>
          </div>
          <Link
            href="/collections/abayas"
            className="flex items-center gap-2 text-sm text-stone-600 hover:text-stone-900 transition-colors"
          >
            <ArrowLeft size={16} />
            Continue Shopping
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <div
                key={item.product.id}
                className="bg-white rounded-xl p-4 md:p-6 shadow-sm border border-stone-100 flex gap-4 md:gap-6"
              >
                <Link
                  href={`/products/${item.product.slug}`}
                  className="w-24 h-32 md:w-32 md:h-40 bg-stone-100 rounded-lg overflow-hidden shrink-0"
                >
                  <div
                    className="w-full h-full bg-cover bg-center"
                    style={{
                      backgroundImage: `url(${item.product.images[0]})`,
                    }}
                  />
                </Link>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <Link
                        href={`/products/${item.product.slug}`}
                        className="text-sm md:text-base font-medium text-stone-800 line-clamp-2 hover:text-stone-600 transition-colors"
                      >
                        {item.product.name}
                      </Link>
                      <p className="text-xs text-stone-400 mt-1">
                        {item.selectedColor} / {item.selectedSize}
                      </p>
                    </div>
                    <button
                      onClick={() => removeItem(item.product.id)}
                      className="p-1.5 text-stone-400 hover:text-rose-500 transition-colors shrink-0"
                      aria-label="Remove item"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>

                  <div className="flex items-end justify-between mt-4">
                    <div className="flex items-center gap-2 border border-stone-200 rounded-lg">
                      <button
                        onClick={() =>
                          updateQuantity(item.product.id, item.quantity - 1)
                        }
                        className="p-2 text-stone-500 hover:text-stone-700"
                        aria-label="Decrease"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="w-8 text-center text-sm font-medium text-stone-700">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          updateQuantity(item.product.id, item.quantity + 1)
                        }
                        className="p-2 text-stone-500 hover:text-stone-700"
                        aria-label="Increase"
                      >
                        <Plus size={14} />
                      </button>
                    </div>

                    <div className="text-right">
                      <p className="text-base font-semibold text-stone-800">
                        ${(item.product.price * item.quantity).toFixed(2)}
                      </p>
                      {item.product.originalPrice && (
                        <p className="text-xs text-stone-400 line-through">
                          $
                          {(
                            item.product.originalPrice * item.quantity
                          ).toFixed(2)}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}

            <button
              onClick={clearCart}
              className="text-sm text-stone-400 hover:text-rose-500 transition-colors"
            >
              Clear Cart
            </button>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-stone-100 sticky top-24">
              <h2 className="text-lg font-semibold text-stone-800 mb-5">
                Order Summary
              </h2>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between text-stone-600">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-stone-600">
                  <span>Shipping</span>
                  <span>
                    {shipping === 0 ? (
                      <span className="text-emerald-600 font-medium">FREE</span>
                    ) : (
                      `$${shipping.toFixed(2)}`
                    )}
                  </span>
                </div>
                {subtotal < 149 && (
                  <div className="flex items-start gap-2 py-2 px-3 bg-amber-50 rounded-lg">
                    <Truck size={14} className="text-amber-600 mt-0.5 shrink-0" />
                    <p className="text-xs text-amber-700">
                      Add ${(149 - subtotal).toFixed(2)} more for free shipping!
                    </p>
                  </div>
                )}
                <div className="border-t border-stone-100 pt-3 flex justify-between font-semibold text-stone-800">
                  <span>Total</span>
                  <span className="text-lg">${total.toFixed(2)}</span>
                </div>
              </div>

              <button className="w-full mt-6 py-3.5 bg-stone-900 text-white text-sm font-medium rounded-full hover:bg-stone-800 transition-colors">
                Proceed to Checkout
              </button>

              <div className="mt-4 flex items-center justify-center gap-4 text-xs text-stone-400">
                <span>Visa</span>
                <span>Mastercard</span>
                <span>Apple Pay</span>
                <span>PayPal</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
