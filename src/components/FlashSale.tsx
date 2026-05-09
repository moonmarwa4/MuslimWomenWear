"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { getFlashSaleProducts } from "@/lib/products";
import { useCartStore } from "@/lib/store";
import { Flame, Clock } from "lucide-react";

export default function FlashSale() {
  const products = getFlashSaleProducts();
  const addItem = useCartStore((s) => s.addItem);
  const [timeLeft, setTimeLeft] = useState({
    hours: 23,
    minutes: 59,
    seconds: 59,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let { hours, minutes, seconds } = prev;
        seconds--;
        if (seconds < 0) {
          seconds = 59;
          minutes--;
        }
        if (minutes < 0) {
          minutes = 59;
          hours--;
        }
        if (hours < 0) {
          hours = 23;
          minutes = 59;
          seconds = 59;
        }
        return { hours, minutes, seconds };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const pad = (n: number) => n.toString().padStart(2, "0");

  return (
    <section className="bg-gradient-to-b from-stone-950 to-stone-900 py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-rose-600/20 rounded-full mb-4">
            <Flame size={16} className="text-rose-500" />
            <span className="text-rose-400 text-xs font-semibold uppercase tracking-wider">
              Flash Sale
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl font-serif text-white mb-4">
            Limited Time Offers
          </h2>
          <div className="flex items-center justify-center gap-3 mb-2">
            <Clock size={16} className="text-stone-400" />
            <span className="text-stone-400 text-sm">Ends in</span>
            <div className="flex gap-2">
              {[
                { value: pad(timeLeft.hours), label: "h" },
                { value: pad(timeLeft.minutes), label: "m" },
                { value: pad(timeLeft.seconds), label: "s" },
              ].map((t) => (
                <div
                  key={t.label}
                  className="flex items-center gap-1"
                >
                  <span className="inline-block w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center text-white font-mono text-sm font-bold">
                    {t.value}
                  </span>
                  <span className="text-stone-500 text-xs">{t.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {products.map((product) => {
            const discount = product.originalPrice
              ? Math.round(
                  ((product.originalPrice - product.price) /
                    product.originalPrice) *
                    100
                )
              : 0;

            return (
              <div
                key={product.id}
                className="group bg-white/5 backdrop-blur rounded-xl overflow-hidden border border-white/10 hover:border-white/20 transition-all"
              >
                <Link href={`/products/${product.slug}`}>
                  <div className="relative aspect-square overflow-hidden">
                    <div
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                      style={{
                        backgroundImage: `url(${product.images[0]})`,
                      }}
                    />
                    <div className="absolute top-2 left-2">
                      <span className="inline-block px-2 py-0.5 bg-rose-600 text-white text-[10px] font-bold rounded-full">
                        -{discount}%
                      </span>
                    </div>
                  </div>
                </Link>
                <div className="p-3">
                  <Link href={`/products/${product.slug}`}>
                    <h3 className="text-xs font-medium text-white/90 line-clamp-2 leading-relaxed mb-2">
                      {product.name}
                    </h3>
                  </Link>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-sm font-bold text-white">
                      ${product.price.toFixed(2)}
                    </span>
                    {product.originalPrice && (
                      <span className="text-xs text-stone-500 line-through">
                        ${product.originalPrice.toFixed(2)}
                      </span>
                    )}
                  </div>
                  <button
                    onClick={() =>
                      addItem(product, product.colors[0], product.sizes[0])
                    }
                    className="w-full py-2 bg-white/10 hover:bg-white/20 text-white text-xs font-medium rounded-lg transition-colors"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
