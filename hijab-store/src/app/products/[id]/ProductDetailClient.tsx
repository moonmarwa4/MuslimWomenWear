'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ShoppingBag, Heart, Truck, RotateCcw, Shield, Check, Minus, Plus, Zap, Star, Lock } from 'lucide-react';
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
  const [activeImage, setActiveImage] = useState(0);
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

  const soldPercent = 50 + Math.floor((product.id.charCodeAt(product.id.length - 1) % 35));
  const mockImages = [0, 1, 2, 3];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-10">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-xs text-warm-gray mb-6">
        <Link href="/" className="hover:text-pink-600 transition-colors">Home</Link>
        <span>/</span>
        <Link href={`/category/${product.category}`} className="hover:text-pink-600 transition-colors capitalize">
          {product.category.replace('-', ' ')}
        </Link>
        <span>/</span>
        <span className="text-gray-900">{product.name}</span>
      </nav>

      <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
        {/* Left: Image Gallery */}
        <div className="flex gap-3">
          {/* Thumbnails */}
          <div className="hidden sm:flex flex-col gap-2 w-16 flex-shrink-0">
            {mockImages.map((img) => (
              <button
                key={img}
                onClick={() => setActiveImage(img)}
                className={`aspect-[3/4] rounded-md overflow-hidden border-2 transition-colors ${
                  activeImage === img ? 'border-pink-500' : 'border-gray-200 hover:border-pink-300'
                }`}
              >
                <div className="w-full h-full bg-gradient-to-br from-pink-50 to-pink-100 flex items-center justify-center">
                  <div className="w-6 h-6 rounded-full bg-pink-200/60" />
                </div>
              </button>
            ))}
          </div>

          {/* Main Image */}
          <div className="flex-1 aspect-[3/4] rounded-xl bg-gradient-to-br from-pink-50 via-pink-100 to-pink-50 flex items-center justify-center border border-pink-100 overflow-hidden relative">
            <div className="text-center">
              <div className="w-36 h-36 mx-auto rounded-full bg-gradient-to-br from-pink-200 to-pink-300 opacity-60" />
              <p className="mt-4 text-pink-600 text-sm font-medium">{product.name}</p>
            </div>
            {discount && (
              <div className="absolute top-4 left-4 px-3 py-1.5 bg-pink-600 text-white text-xs font-bold">
                Save {discount}% OFF
              </div>
            )}
          </div>
        </div>

        {/* Right: Product Details */}
        <div className="space-y-5">
          {/* Title and Rating */}
          <div>
            <h1 className="text-xl lg:text-2xl font-bold text-gray-900 mb-2">{product.name}</h1>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} className={i < 4 ? 'text-pink-400 fill-pink-400' : 'text-gray-300'} />
                ))}
              </div>
              <span className="text-xs text-warm-gray">(12) Reviews</span>
            </div>
          </div>

          {/* Price */}
          <div className="flex items-center gap-3 flex-wrap">
            {product.originalPrice && (
              <span className="text-base text-gray-400 line-through">${product.originalPrice.toFixed(2)}</span>
            )}
            <span className="text-2xl font-bold text-pink-600">${product.price.toFixed(2)}</span>
            {discount && (
              <span className="px-2 py-1 bg-pink-100 text-pink-700 text-xs font-bold rounded-sm">
                Save {discount}% OFF
              </span>
            )}
          </div>

          {/* Flash Sale Progress */}
          {(discount || product.bestseller) && (
            <div className="p-3 bg-pink-50 border border-pink-200 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Zap size={14} className="text-pink-600" fill="currentColor" />
                <span className="text-xs font-bold text-pink-700 uppercase tracking-wider">Flash Sale</span>
              </div>
              <div className="w-full h-2 bg-pink-100 rounded-full overflow-hidden mb-1">
                <div
                  className="h-full bg-gradient-to-r from-pink-400 to-pink-600 rounded-full transition-all"
                  style={{ width: `${soldPercent}%` }}
                />
              </div>
              <p className="text-[11px] text-pink-600 font-medium">{soldPercent}% sold</p>
            </div>
          )}

          {/* Color */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-2.5">
              Color: <span className="font-normal text-warm-gray">{selectedColor.name}</span>
            </h3>
            <div className="flex gap-2.5">
              {product.colors.map((color) => (
                <button
                  key={color.hex}
                  onClick={() => setSelectedColor(color)}
                  className={`w-9 h-9 rounded-full border-2 transition-all ${
                    selectedColor.hex === color.hex
                      ? 'border-pink-500 ring-2 ring-pink-200 scale-110'
                      : 'border-gray-200 hover:border-pink-300'
                  }`}
                  style={{ backgroundColor: color.hex }}
                  title={color.name}
                />
              ))}
            </div>
          </div>

          {/* Size */}
          <div>
            <div className="flex items-center justify-between mb-2.5">
              <h3 className="text-sm font-semibold text-gray-900">Size</h3>
              <button className="text-xs text-pink-600 font-medium hover:text-pink-700 underline">
                Size Guide
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`min-w-[3rem] px-4 py-2.5 text-xs font-semibold border transition-all ${
                    selectedSize === size
                      ? 'bg-pink-600 text-white border-pink-600'
                      : 'bg-white text-gray-700 border-gray-300 hover:border-pink-400 hover:text-pink-700'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-2.5">Quantity</h3>
            <div className="inline-flex items-center border border-gray-300">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="p-3 text-gray-600 hover:text-pink-600 hover:bg-pink-50 transition-colors"
              >
                <Minus size={14} />
              </button>
              <span className="w-12 text-center text-sm font-semibold">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="p-3 text-gray-600 hover:text-pink-600 hover:bg-pink-50 transition-colors"
              >
                <Plus size={14} />
              </button>
            </div>
          </div>

          {/* Add to Cart */}
          <div className="flex gap-3 pt-2">
            <button
              onClick={handleAddToCart}
              className={`flex-1 inline-flex items-center justify-center gap-2 px-6 py-4 font-semibold text-sm uppercase tracking-wider transition-all ${
                added
                  ? 'bg-green-500 text-white'
                  : 'bg-pink-600 text-white hover:bg-pink-700 hover:shadow-lg'
              }`}
            >
              {added ? (
                <>
                  <Check size={18} /> Added to Cart
                </>
              ) : (
                <>
                  <ShoppingBag size={18} /> Add to Cart — ${(product.price * quantity).toFixed(2)}
                </>
              )}
            </button>
            <button
              className="p-4 border-2 border-pink-200 text-pink-600 hover:bg-pink-50 hover:border-pink-400 transition-colors"
              aria-label="Add to wishlist"
            >
              <Heart size={18} />
            </button>
          </div>

          {/* Trust Badges */}
          <div className="pt-4 border-t border-gray-100 grid grid-cols-2 gap-3">
            <div className="flex items-center gap-2.5 text-xs text-warm-gray">
              <Truck size={16} className="text-pink-500 flex-shrink-0" />
              <span>Free shipping over $159</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs text-warm-gray">
              <RotateCcw size={16} className="text-pink-500 flex-shrink-0" />
              <span>Easy 30-day returns</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs text-warm-gray">
              <Shield size={16} className="text-pink-500 flex-shrink-0" />
              <span>No customs duties</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs text-warm-gray">
              <Lock size={16} className="text-pink-500 flex-shrink-0" />
              <span>Secure payments</span>
            </div>
          </div>

          {/* Free Shipping Threshold */}
          <div className="p-3 bg-pink-50 border border-pink-100 rounded-lg text-center">
            <p className="text-xs text-pink-700 font-medium">
              🚚 Buy <span className="font-bold">${Math.max(0, 159 - product.price * quantity).toFixed(2)}</span> more to enjoy <span className="font-bold">FREE Shipping</span>
            </p>
          </div>

          {/* Description */}
          <div className="pt-4 border-t border-gray-100">
            <h3 className="text-sm font-semibold text-gray-900 mb-2">Description</h3>
            <p className="text-sm text-warm-gray leading-relaxed">{product.description}</p>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-16 pt-10 border-t border-pink-100">
          <h2 className="text-xl font-bold text-gray-900 mb-6 uppercase tracking-wide">You May Also Like</h2>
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
