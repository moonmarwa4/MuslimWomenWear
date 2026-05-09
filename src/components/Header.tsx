"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ShoppingBag,
  Search,
  Menu,
  X,
  ChevronDown,
  Heart,
  User,
} from "lucide-react";
import { useCartStore } from "@/lib/store";

const navLinks = [
  {
    label: "Abayas",
    href: "/collections/abayas",
    submenu: [
      { label: "All Abayas", href: "/collections/abayas" },
      { label: "Open Abayas", href: "/collections/abayas" },
      { label: "Closed Abayas", href: "/collections/abayas" },
      { label: "Satin Abayas", href: "/collections/abayas" },
      { label: "Embroidered Abayas", href: "/collections/abayas" },
    ],
  },
  {
    label: "Hijabs & Khimars",
    href: "/collections/hijabs",
    submenu: [
      { label: "Chiffon Hijabs", href: "/collections/hijabs" },
      { label: "Jersey Hijabs", href: "/collections/hijabs" },
      { label: "Silk Hijabs", href: "/collections/hijabs" },
      { label: "Khimar Sets", href: "/collections/khimars" },
    ],
  },
  {
    label: "Modest Dresses",
    href: "/collections/dresses",
  },
  {
    label: "Sets",
    href: "/collections/sets",
  },
  {
    label: "Accessories",
    href: "/collections/accessories",
  },
  {
    label: "New Arrivals",
    href: "/collections/new-arrivals",
  },
  {
    label: "Sale",
    href: "/collections/sale",
  },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSubmenu, setActiveSubmenu] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const totalItems = useCartStore((s) => s.totalItems());
  const toggleCart = useCartStore((s) => s.toggleCart);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-stone-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 -ml-2 text-stone-700 hover:text-stone-900"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="flex flex-col items-center">
              <span className="text-xl md:text-2xl font-serif tracking-[0.2em] text-stone-800 uppercase">
                Noor
              </span>
              <span className="text-[10px] md:text-xs tracking-[0.35em] text-stone-500 uppercase -mt-0.5">
                Collection
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            {navLinks.map((link) => (
              <div
                key={link.label}
                className="relative group"
                onMouseEnter={() =>
                  link.submenu && setActiveSubmenu(link.label)
                }
                onMouseLeave={() => setActiveSubmenu(null)}
              >
                <Link
                  href={link.href}
                  className={`flex items-center gap-1 px-3 py-2 text-sm font-medium tracking-wide transition-colors ${
                    link.label === "Sale"
                      ? "text-rose-600 hover:text-rose-700"
                      : "text-stone-600 hover:text-stone-900"
                  }`}
                >
                  {link.label}
                  {link.submenu && (
                    <ChevronDown
                      size={14}
                      className="text-stone-400 group-hover:text-stone-600 transition-transform group-hover:rotate-180"
                    />
                  )}
                </Link>

                {link.submenu && activeSubmenu === link.label && (
                  <div className="absolute top-full left-0 w-56 bg-white shadow-xl border border-stone-100 rounded-lg py-2 animate-in fade-in slide-in-from-top-2 duration-200">
                    {link.submenu.map((sub) => (
                      <Link
                        key={sub.label}
                        href={sub.href}
                        className="block px-4 py-2.5 text-sm text-stone-600 hover:text-stone-900 hover:bg-stone-50 transition-colors"
                      >
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-1 sm:gap-2">
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="p-2 text-stone-600 hover:text-stone-900 transition-colors"
              aria-label="Search"
            >
              <Search size={20} />
            </button>
            <Link
              href="/about"
              className="hidden sm:flex p-2 text-stone-600 hover:text-stone-900 transition-colors"
              aria-label="Account"
            >
              <User size={20} />
            </Link>
            <button
              className="hidden sm:flex p-2 text-stone-600 hover:text-stone-900 transition-colors"
              aria-label="Wishlist"
            >
              <Heart size={20} />
            </button>
            <button
              onClick={toggleCart}
              className="relative p-2 text-stone-600 hover:text-stone-900 transition-colors"
              aria-label="Cart"
            >
              <ShoppingBag size={20} />
              {totalItems > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-stone-900 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Search bar */}
      {searchOpen && (
        <div className="border-t border-stone-100 bg-white px-4 py-3 animate-in slide-in-from-top-2 duration-200">
          <div className="max-w-2xl mx-auto relative">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400"
            />
            <input
              type="text"
              placeholder="Search for abayas, hijabs, dresses..."
              className="w-full pl-11 pr-4 py-3 bg-stone-50 border border-stone-200 rounded-full text-sm text-stone-800 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-stone-300 focus:border-transparent"
              autoFocus
            />
          </div>
        </div>
      )}

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-stone-100 bg-white absolute left-0 right-0 shadow-xl max-h-[80vh] overflow-y-auto animate-in slide-in-from-top-2 duration-200">
          <nav className="py-4 px-4">
            {navLinks.map((link) => (
              <div key={link.label}>
                <Link
                  href={link.href}
                  className={`block py-3 px-3 text-base font-medium border-b border-stone-50 ${
                    link.label === "Sale"
                      ? "text-rose-600"
                      : "text-stone-700"
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              </div>
            ))}
            <div className="mt-4 pt-4 border-t border-stone-100">
              <Link
                href="/about"
                className="block py-3 px-3 text-base text-stone-600"
                onClick={() => setMobileMenuOpen(false)}
              >
                About Us
              </Link>
              <Link
                href="/contact"
                className="block py-3 px-3 text-base text-stone-600"
                onClick={() => setMobileMenuOpen(false)}
              >
                Contact Us
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
