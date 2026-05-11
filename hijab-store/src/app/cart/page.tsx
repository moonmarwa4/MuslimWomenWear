'use client';

import Link from 'next/link';
import { Minus, Plus, Trash2, ShoppingBag, ArrowLeft } from 'lucide-react';
import { useCart } from '@/lib/cart-context';

export default function CartPage() {
  const { items, removeItem, updateQuantity, totalPrice, totalItems } = useCart();

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-pink-50 flex items-center justify-center">
          <ShoppingBag className="text-pink-300" size={40} />
        </div>
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Your Cart is Empty</h1>
        <p className="text-warm-gray mb-8">Looks like you haven&apos;t added anything to your cart yet.</p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-pink-500 text-white font-medium hover:bg-pink-600 transition-colors"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl lg:text-3xl font-bold text-gray-900">Shopping Cart</h1>
        <span className="text-sm text-warm-gray">{totalItems} item{totalItems !== 1 ? 's' : ''}</span>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <div
              key={`${item.product.id}-${item.selectedColor.hex}-${item.selectedSize}`}
              className="flex gap-4 p-4 rounded-2xl border border-pink-100 bg-white hover:shadow-sm transition-shadow"
            >
              <div className="w-24 h-28 sm:w-28 sm:h-32 rounded-xl bg-gradient-to-br from-pink-50 to-pink-100 flex items-center justify-center flex-shrink-0">
                <div className="w-12 h-12 rounded-full bg-pink-200 opacity-60" />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <Link
                      href={`/products/${item.product.id}`}
                      className="text-sm font-medium text-gray-900 hover:text-pink-600 transition-colors line-clamp-1"
                    >
                      {item.product.name}
                    </Link>
                    <div className="flex items-center gap-2 mt-1">
                      <span
                        className="w-4 h-4 rounded-full border border-gray-200"
                        style={{ backgroundColor: item.selectedColor.hex }}
                      />
                      <span className="text-xs text-warm-gray">{item.selectedColor.name}</span>
                      <span className="text-xs text-warm-gray">|</span>
                      <span className="text-xs text-warm-gray">{item.selectedSize}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => removeItem(item.product.id, item.selectedColor.hex, item.selectedSize)}
                    className="p-1.5 text-gray-400 hover:text-pink-600 transition-colors"
                    aria-label="Remove item"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>

                <div className="flex items-center justify-between mt-3">
                  <div className="inline-flex items-center gap-2 border border-pink-200 rounded-lg px-2 py-0.5">
                    <button
                      onClick={() => updateQuantity(item.product.id, item.selectedColor.hex, item.selectedSize, item.quantity - 1)}
                      className="p-1 text-warm-gray hover:text-pink-600 transition-colors"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="w-6 text-center text-sm font-medium">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.product.id, item.selectedColor.hex, item.selectedSize, item.quantity + 1)}
                      className="p-1 text-warm-gray hover:text-pink-600 transition-colors"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                  <p className="font-semibold text-pink-700">${(item.product.price * item.quantity).toFixed(2)}</p>
                </div>
              </div>
            </div>
          ))}

          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-pink-600 hover:text-pink-700 font-medium mt-4 transition-colors"
          >
            <ArrowLeft size={16} /> Continue Shopping
          </Link>
        </div>

        <div className="lg:col-span-1">
          <div className="sticky top-24 p-6 rounded-2xl bg-pink-50 border border-pink-100">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Order Summary</h2>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between text-warm-gray">
                <span>Subtotal</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-warm-gray">
                <span>Shipping</span>
                <span>{totalPrice >= 75 ? 'Free' : '$5.99'}</span>
              </div>
              <div className="border-t border-pink-200 pt-3 flex justify-between font-semibold text-gray-900">
                <span>Total</span>
                <span className="text-pink-700">${(totalPrice + (totalPrice >= 75 ? 0 : 5.99)).toFixed(2)}</span>
              </div>
            </div>
            {totalPrice < 75 && (
              <p className="text-xs text-pink-600 mt-3">
                Add ${(75 - totalPrice).toFixed(2)} more for free shipping!
              </p>
            )}
            <Link
              href="/checkout"
              className="block w-full mt-6 px-6 py-4 rounded-xl bg-pink-500 text-white text-center font-medium hover:bg-pink-600 transition-colors hover:shadow-lg hover:shadow-pink-200"
            >
              Proceed to Checkout
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
