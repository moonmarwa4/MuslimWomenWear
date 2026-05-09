"use client";

import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-stone-900 text-stone-300">
      {/* Newsletter section */}
      <div className="border-b border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 md:py-16">
          <div className="max-w-xl mx-auto text-center">
            <h3 className="text-2xl font-serif text-white mb-2">
              Join Our Community
            </h3>
            <p className="text-stone-400 mb-6 text-sm">
              Be the first to discover new arrivals, exclusive offers, and
              timeless pieces inspired by faith and elegance.
            </p>
            <form className="flex gap-3" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Your email address"
                className="flex-1 px-5 py-3 bg-stone-800 border border-stone-700 rounded-full text-sm text-white placeholder:text-stone-500 focus:outline-none focus:ring-2 focus:ring-stone-600 focus:border-transparent"
              />
              <button
                type="submit"
                className="px-7 py-3 bg-white text-stone-900 text-sm font-medium rounded-full hover:bg-stone-100 transition-colors whitespace-nowrap"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="mb-4">
              <span className="text-xl font-serif tracking-[0.2em] text-white uppercase">
                Noor
              </span>
              <br />
              <span className="text-[10px] tracking-[0.35em] text-stone-500 uppercase">
                Collection
              </span>
            </div>
            <p className="text-sm text-stone-400 leading-relaxed mb-6">
              Modest. Elegant. Unmistakably yours. We create timeless modest
              fashion for the modern Muslim woman.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-stone-800 flex items-center justify-center text-stone-400 hover:bg-stone-700 hover:text-white transition-colors"
                aria-label="Instagram"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-stone-800 flex items-center justify-center text-stone-400 hover:bg-stone-700 hover:text-white transition-colors"
                aria-label="Facebook"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-stone-800 flex items-center justify-center text-stone-400 hover:bg-stone-700 hover:text-white transition-colors"
                aria-label="TikTok"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
                </svg>
              </a>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Shop
            </h4>
            <ul className="space-y-3">
              {[
                { label: "New Arrivals", href: "/collections/new-arrivals" },
                { label: "Abayas", href: "/collections/abayas" },
                { label: "Hijabs", href: "/collections/hijabs" },
                { label: "Khimars", href: "/collections/khimars" },
                { label: "Modest Dresses", href: "/collections/dresses" },
                { label: "Matching Sets", href: "/collections/sets" },
                { label: "Accessories", href: "/collections/accessories" },
                { label: "Sale", href: "/collections/sale" },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-stone-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Info */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Information
            </h4>
            <ul className="space-y-3">
              {[
                { label: "About Us", href: "/about" },
                { label: "Contact Us", href: "/contact" },
                { label: "Shipping & Returns", href: "/contact" },
                { label: "Size Guide", href: "/contact" },
                { label: "Privacy Policy", href: "/contact" },
                { label: "Terms & Conditions", href: "/contact" },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-stone-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Contact
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Mail size={16} className="text-stone-500 mt-0.5 shrink-0" />
                <span className="text-sm text-stone-400">
                  support@noorcollection.com
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Phone size={16} className="text-stone-500 mt-0.5 shrink-0" />
                <span className="text-sm text-stone-400">+1 (555) 123-4567</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-stone-500 mt-0.5 shrink-0" />
                <span className="text-sm text-stone-400">
                  Worldwide Shipping
                  <br />
                  Serving 50+ Countries
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-stone-500">
              &copy; {new Date().getFullYear()} Noor Collection. All rights
              reserved.
            </p>
            <div className="flex items-center gap-6">
              <span className="text-xs text-stone-500">Visa</span>
              <span className="text-xs text-stone-500">Mastercard</span>
              <span className="text-xs text-stone-500">Apple Pay</span>
              <span className="text-xs text-stone-500">PayPal</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
