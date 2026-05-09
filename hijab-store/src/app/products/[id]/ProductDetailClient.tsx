'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ShoppingBag, Heart, Truck, RotateCcw, Check, Minus, Plus } from 'lucide-react';
import { Product, ProductColor } from '@/lib/types';
import { useCart } from '@/lib/cart-context';
import ProductCard from '@/components/ProductCard';

interface ProductDetailClientProps {
  product: Product;
  relatedProducts: Product[];
}

export default function ProductDetailClient({ product, relatedProducts }: ProductDetailClientProps) {
  const [selectedColor, setSelectedColor] = useState<ProductColor>(product.colors[0]);
  const [selectedSize, setSelectedSize] = useState<string>(product.sizes[0]);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const { addItem } = useCart();

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addItem(product, selectedColor, selectedSize);
    }
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
      <nav className="flex items-center gap-2 text-sm text-warm-gray mb-8">
        <Link href="/" className="hover:text-pink-600 transition-colors">Home</Link>
        <span>/</span>
        <Link href={`/category/${product.category}`} className="hover:text-pink-600 transition-colors capitalize">
          {product.category.replace('-', ' ')}
        </Link>
        <span>/</span>
        <span className="text-pink-700">{product.name}</span>
      </nav>

      <div className="grid lg:grid-cols-2 gap-8 lg:gap-16">
        <div className="space-y-4">
          <div className="aspect-[3/4] rounded-3xl bg-gradient-to-br from-pink-50 via-pink-100 to-pink-50 flex items-center justify-center border border-pink-100 overflow-hidden">
            <div className="text-center">
              <div className="w-40 h-40 mx-auto rounded-full bg-gradient-to-br from-pink-200 to-pink-400 opacity-60" />
              <p className="mt-4 text-pink-600 text-sm font-medium">{product.name}</p>
            </div>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="aspect-square rounded-xl bg-gradient-to-br from-pink-50 to-pink-100 border border-pink-100 flex items-center justify-center cursor-pointer hover:border-pink-300 transition-colors"
              >
                <div className="w-8 h-8 rounded-full bg-pink-200 opacity-50" />
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div>
            {product.newArrival && (
              <span className="inline-block px-3 py-1 bg-pink-100 text-pink-700 text-xs font-medium rounded-full mb-3">
                New Arrival
              </span>
            )}
            {product.bestseller && (
              <span className="inline-block px-3 py-1 bg-rose-gold/10 text-rose-gold text-xs font-medium rounded-full mb-3 ml-2">
                Bestseller
              </span>
            )}
            <h1 className="text-2xl lg:text-3xl font-bold text-gray-900">{product.name}</h1>
            <div className="flex items-center gap-3 mt-3">
              <span className="text-2xl font-bold text-pink-700">${product.price.toFixed(2)}</span>
              {product.originalPrice && (
                <>
                  <span className="text-lg text-gray-400 line-through">${product.originalPrice.toFixed(2)}</span>
                  <span className="px-2 py-0.5 bg-pink-100 text-pink-700 text-sm font-medium rounded-full">
                    -{discount}%
                  </span>
                </>
              )}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-3">
              Color: <span className="font-normal text-warm-gray">{selectedColor.name}</span>
            </h3>
            <div className="flex gap-3">
              {product.colors.map((color) => (
                <button
                  key={color.hex}
                  onClick={() => setSelectedColor(color)}
                  className={`w-10 h-10 rounded-full border-2 transition-all ${
                    selectedColor.hex === color.hex
                      ? 'border-pink-500 scale-110 shadow-lg'
                      : 'border-gray-200 hover:border-pink-300'
                  }`}
                  style={{ backgroundColor: color.hex }}
                  title={color.name}
                />
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-3">Size</h3>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`min-w-[3rem] px-4 py-2.5 rounded-xl text-sm font-medium border transition-all ${
                    selectedSize === size
                      ? 'bg-pink-500 text-white border-pink-500 shadow-md'
                      : 'bg-white text-warm-gray border-pink-200 hover:border-pink-400 hover:text-pink-700'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-3">Quantity</h3>
            <div className="inline-flex items-center gap-3 border border-pink-200 rounded-xl px-3 py-1">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="p-1.5 text-warm-gray hover:text-pink-600 transition-colors"
              >
                <Minus size={16} />
              </button>
              <span className="w-8 text-center font-medium">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="p-1.5 text-warm-gray hover:text-pink-600 transition-colors"
              >
                <Plus size={16} />
              </button>
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            <button
              onClick={handleAddToCart}
              className={`flex-1 inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl font-medium text-white transition-all ${
                added
                  ? 'bg-green-500'
                  : 'bg-pink-500 hover:bg-pink-600 hover:shadow-lg hover:shadow-pink-200'
              }`}
            >
              {added ? (
                <>
                  <Check size={20} /> Added to Cart
                </>
              ) : (
                <>
                  <ShoppingBag size={20} /> Add to Cart
                </>
              )}
            </button>
            <button
              className="p-4 border-2 border-pink-200 rounded-xl text-pink-600 hover:bg-pink-50 transition-colors"
              aria-label="Add to wishlist"
            >
              <Heart size={20} />
            </button>
          </div>

          <div className="border-t border-pink-100 pt-6 space-y-3">
            <div className="flex items-center gap-3 text-sm text-warm-gray">
              <Truck size={18} className="text-pink-500" />
              <span>Free shipping on orders over $75</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-warm-gray">
              <RotateCcw size={18} className="text-pink-500" />
              <span>30-day easy returns</span>
            </div>
          </div>

          <div className="border-t border-pink-100 pt-6">
            <h3 className="text-sm font-semibold text-gray-900 mb-3">Description</h3>
            <p className="text-sm text-warm-gray leading-relaxed">{product.description}</p>
          </div>
        </div>
      </div>

      {relatedProducts.length > 0 && (
        <section className="mt-16 pt-12 border-t border-pink-100">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">You May Also Like</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
