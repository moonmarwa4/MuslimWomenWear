'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ShoppingBag, Menu, X, Search, Heart, User } from 'lucide-react';
import { useCart } from '@/lib/cart-context';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { totalItems } = useCart();

  const navItems = [
    { label: 'HOME', href: '/' },
    { label: 'NEW IN', href: '/category/modest-dresses', badge: 'New' },
    { label: 'BEST SELLER', href: '/category/abayas' },
    { label: 'ABAYA', href: '/category/abayas' },
    { label: 'DRESSES', href: '/category/modest-dresses' },
    { label: 'PRAYER WEAR', href: '/category/prayer-wear' },
    { label: 'SETS', href: '/category/matching-sets' },
    { label: 'HIJABS', href: '/category/hijabs-accessories' },
    { label: 'SALE', href: '/category/abayas', sale: true },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      {/* Announcement Bar */}
      <div className="bg-pink-600 text-white overflow-hidden">
        <div className="animate-marquee flex whitespace-nowrap py-2">
          {[...Array(4)].map((_, i) => (
            <span key={i} className="mx-8 text-xs font-medium tracking-wide">
              ✈ FREE SHIPPING on orders over $159 &nbsp;&nbsp;•&nbsp;&nbsp; No Customs Duties For All Items &nbsp;&nbsp;•&nbsp;&nbsp; Easy 30-Day Returns
            </span>
          ))}
        </div>
      </div>

      {/* Main Header */}
      <div className="border-b border-pink-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Left: Menu + Search */}
            <div className="flex items-center gap-4">
              <button
                className="lg:hidden p-2 text-gray-700 hover:text-pink-600 transition-colors"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
              <button className="flex items-center gap-1.5 text-gray-700 hover:text-pink-600 transition-colors" aria-label="Search">
                <Search size={18} />
                <span className="hidden sm:inline text-xs font-medium uppercase tracking-wide">Search</span>
              </button>
            </div>

            {/* Center: Logo */}
            <Link href="/" className="absolute left-1/2 -translate-x-1/2">
              <h1 className="text-2xl sm:text-3xl font-bold tracking-widest text-gradient-pink">
                MODESTA
              </h1>
            </Link>

            {/* Right: Icons */}
            <div className="flex items-center gap-2 sm:gap-4">
              <button className="hidden md:flex items-center gap-1 p-2 text-gray-700 hover:text-pink-600 transition-colors" aria-label="Account">
                <User size={18} />
              </button>
              <button className="hidden md:flex items-center gap-1 p-2 text-gray-700 hover:text-pink-600 transition-colors" aria-label="Wishlist">
                <Heart size={18} />
              </button>
              <Link
                href="/cart"
                className="relative p-2 text-gray-700 hover:text-pink-600 transition-colors"
                aria-label="Cart"
              >
                <ShoppingBag size={18} />
                {totalItems > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-5 h-5 rounded-full bg-pink-500 text-white text-[10px] flex items-center justify-center font-bold">
                    {totalItems}
                  </span>
                )}
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Bar */}
      <nav className="hidden lg:block border-b border-pink-50 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center gap-8 h-12">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className={`relative text-xs font-semibold uppercase tracking-wider transition-colors ${
                  item.sale ? 'text-pink-600 hover:text-pink-700' : 'text-gray-700 hover:text-pink-600'
                }`}
              >
                {item.label}
                {item.badge && (
                  <span className="absolute -top-2 -right-4 text-[9px] font-bold text-pink-600 bg-pink-100 px-1 rounded">
                    {item.badge}
                  </span>
                )}
              </Link>
            ))}
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-pink-100 shadow-lg absolute inset-x-0 top-full z-50">
          <nav className="px-4 py-4 space-y-1 max-h-[70vh] overflow-y-auto">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className={`block px-4 py-3 text-sm font-semibold uppercase tracking-wider rounded-lg transition-colors ${
                  item.sale
                    ? 'text-pink-600 hover:bg-pink-50'
                    : 'text-gray-700 hover:text-pink-600 hover:bg-pink-50'
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                <span className="flex items-center gap-2">
                  {item.label}
                  {item.badge && (
                    <span className="text-[9px] font-bold text-pink-600 bg-pink-100 px-1.5 py-0.5 rounded">
                      {item.badge}
                    </span>
                  )}
                </span>
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
