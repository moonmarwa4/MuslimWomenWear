'use client';

import { useState, useMemo } from 'react';
import { SlidersHorizontal, X, Grid3x3, LayoutList } from 'lucide-react';
import { Product } from '@/lib/types';
import ProductCard from './ProductCard';

interface ProductGridProps {
  products: Product[];
  title?: string;
  showFilters?: boolean;
}

const ALL_COLORS = [
  { name: 'Black', hex: '#1a1a1a' },
  { name: 'White', hex: '#f5f5f5' },
  { name: 'Pink', hex: '#f8b4c8' },
  { name: 'Navy', hex: '#1e3a5f' },
  { name: 'Beige', hex: '#d4b896' },
  { name: 'Green', hex: '#9caf88' },
  { name: 'Rose', hex: '#c48b9f' },
  { name: 'Cream', hex: '#fefaf6' },
];

const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'One Size', 'Plus Size'];

const PRICE_RANGES = [
  { label: 'Under $50', min: 0, max: 50 },
  { label: '$50 - $80', min: 50, max: 80 },
  { label: '$80 - $100', min: 80, max: 100 },
  { label: 'Over $100', min: 100, max: Infinity },
];

export default function ProductGrid({ products, title, showFilters = true }: ProductGridProps) {
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [selectedPriceRange, setSelectedPriceRange] = useState<number | null>(null);
  const [sortBy, setSortBy] = useState<string>('featured');

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (selectedSizes.length > 0) {
      result = result.filter((p) => p.sizes.some((s) => selectedSizes.includes(s)));
    }

    if (selectedColors.length > 0) {
      result = result.filter((p) =>
        p.colors.some((c) => selectedColors.includes(c.hex))
      );
    }

    if (selectedPriceRange !== null) {
      const range = PRICE_RANGES[selectedPriceRange];
      result = result.filter((p) => p.price >= range.min && p.price < range.max);
    }

    switch (sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        result.sort((a, b) => (b.newArrival ? 1 : 0) - (a.newArrival ? 1 : 0));
        break;
      default:
        result.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    }

    return result;
  }, [products, selectedSizes, selectedColors, selectedPriceRange, sortBy]);

  const toggleSize = (size: string) => {
    setSelectedSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
    );
  };

  const toggleColor = (hex: string) => {
    setSelectedColors((prev) =>
      prev.includes(hex) ? prev.filter((c) => c !== hex) : [...prev, hex]
    );
  };

  const clearFilters = () => {
    setSelectedSizes([]);
    setSelectedColors([]);
    setSelectedPriceRange(null);
  };

  const hasFilters = selectedSizes.length > 0 || selectedColors.length > 0 || selectedPriceRange !== null;

  return (
    <section className="py-10 lg:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {title && (
          <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-8 uppercase tracking-wide">{title}</h2>
        )}

        {showFilters && (
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-pink-100">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setFiltersOpen(!filtersOpen)}
                className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold uppercase tracking-wider border transition-colors ${
                  filtersOpen ? 'bg-pink-600 text-white border-pink-600' : 'border-gray-300 text-gray-700 hover:border-pink-400'
                }`}
              >
                <SlidersHorizontal size={14} />
                Filters
                {hasFilters && (
                  <span className="w-4 h-4 rounded-full bg-pink-500 text-white text-[10px] flex items-center justify-center">
                    {selectedSizes.length + selectedColors.length + (selectedPriceRange !== null ? 1 : 0)}
                  </span>
                )}
              </button>
              {hasFilters && (
                <button
                  onClick={clearFilters}
                  className="inline-flex items-center gap-1 text-xs text-warm-gray hover:text-pink-600 transition-colors"
                >
                  <X size={12} /> Clear all
                </button>
              )}
            </div>

            <div className="flex items-center gap-3">
              <span className="text-xs text-warm-gray">{filteredProducts.length} products</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3 py-2 border border-gray-300 text-xs font-medium text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-pink-300"
              >
                <option value="featured">Featured</option>
                <option value="newest">Newest</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
              <div className="hidden sm:flex items-center gap-1 border border-gray-300">
                <button className="p-2 bg-pink-50 text-pink-600" aria-label="Grid view">
                  <Grid3x3 size={14} />
                </button>
                <button className="p-2 text-gray-400 hover:text-pink-600" aria-label="List view">
                  <LayoutList size={14} />
                </button>
              </div>
            </div>
          </div>
        )}

        {filtersOpen && showFilters && (
          <div className="mb-8 p-5 border border-pink-100 bg-pink-50/50">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-widest text-gray-900 mb-3">Size</h4>
                <div className="flex flex-wrap gap-2">
                  {SIZES.map((size) => (
                    <button
                      key={size}
                      onClick={() => toggleSize(size)}
                      className={`px-3 py-1.5 text-[11px] font-semibold border transition-colors ${
                        selectedSizes.includes(size)
                          ? 'bg-pink-600 text-white border-pink-600'
                          : 'bg-white text-gray-600 border-gray-300 hover:border-pink-400'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-widest text-gray-900 mb-3">Color</h4>
                <div className="flex flex-wrap gap-2">
                  {ALL_COLORS.map((color) => (
                    <button
                      key={color.hex}
                      onClick={() => toggleColor(color.hex)}
                      className={`w-7 h-7 rounded-full border-2 transition-all ${
                        selectedColors.includes(color.hex)
                          ? 'border-pink-500 ring-2 ring-pink-200 scale-110'
                          : 'border-gray-200 hover:border-pink-300'
                      }`}
                      style={{ backgroundColor: color.hex }}
                      title={color.name}
                    />
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-widest text-gray-900 mb-3">Price</h4>
                <div className="flex flex-wrap gap-2">
                  {PRICE_RANGES.map((range, index) => (
                    <button
                      key={range.label}
                      onClick={() => setSelectedPriceRange(selectedPriceRange === index ? null : index)}
                      className={`px-3 py-1.5 text-[11px] font-semibold border transition-colors ${
                        selectedPriceRange === index
                          ? 'bg-pink-600 text-white border-pink-600'
                          : 'bg-white text-gray-600 border-gray-300 hover:border-pink-400'
                      }`}
                    >
                      {range.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-warm-gray text-lg mb-4">No products match your filters.</p>
            <button
              onClick={clearFilters}
              className="text-pink-600 font-medium text-sm uppercase tracking-wider hover:text-pink-700 transition-colors"
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
