import Link from 'next/link';
import { Globe, Mail, MessageCircle } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-pink-50 border-t border-pink-100 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          <div>
            <h3 className="text-2xl font-bold text-gradient-pink mb-4">MODESTA</h3>
            <p className="text-sm text-warm-gray leading-relaxed">
              Elevating modest fashion with elegant designs that celebrate your style and values.
              Quality craftsmanship meets contemporary aesthetics.
            </p>
            <div className="flex gap-4 mt-6">
              <a href="#" className="p-2 rounded-full bg-pink-100 text-pink-600 hover:bg-pink-200 transition-colors" aria-label="Website">
                <Globe size={18} />
              </a>
              <a href="#" className="p-2 rounded-full bg-pink-100 text-pink-600 hover:bg-pink-200 transition-colors" aria-label="Email">
                <Mail size={18} />
              </a>
              <a href="#" className="p-2 rounded-full bg-pink-100 text-pink-600 hover:bg-pink-200 transition-colors" aria-label="Message">
                <MessageCircle size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-pink-800 mb-4">Shop</h4>
            <ul className="space-y-3">
              <li><Link href="/category/abayas" className="text-sm text-warm-gray hover:text-pink-600 transition-colors">Abayas</Link></li>
              <li><Link href="/category/modest-dresses" className="text-sm text-warm-gray hover:text-pink-600 transition-colors">Modest Dresses</Link></li>
              <li><Link href="/category/prayer-wear" className="text-sm text-warm-gray hover:text-pink-600 transition-colors">Prayer Wear</Link></li>
              <li><Link href="/category/matching-sets" className="text-sm text-warm-gray hover:text-pink-600 transition-colors">Matching Sets</Link></li>
              <li><Link href="/category/hijabs-accessories" className="text-sm text-warm-gray hover:text-pink-600 transition-colors">Hijabs & Accessories</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-pink-800 mb-4">Help</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-sm text-warm-gray hover:text-pink-600 transition-colors">Size Guide</a></li>
              <li><a href="#" className="text-sm text-warm-gray hover:text-pink-600 transition-colors">Shipping & Returns</a></li>
              <li><a href="#" className="text-sm text-warm-gray hover:text-pink-600 transition-colors">FAQ</a></li>
              <li><a href="#" className="text-sm text-warm-gray hover:text-pink-600 transition-colors">Contact Us</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-pink-800 mb-4">Newsletter</h4>
            <p className="text-sm text-warm-gray mb-4">Subscribe for exclusive offers and new arrivals.</p>
            <form className="flex gap-2">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-4 py-2 rounded-full border border-pink-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-pink-300 focus:border-transparent"
              />
              <button
                type="submit"
                className="px-5 py-2 rounded-full bg-pink-500 text-white text-sm font-medium hover:bg-pink-600 transition-colors"
              >
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-pink-200 text-center">
          <p className="text-sm text-warm-gray">
            &copy; {new Date().getFullYear()} MODESTA. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
