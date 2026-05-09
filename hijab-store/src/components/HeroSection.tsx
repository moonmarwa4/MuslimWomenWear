import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden gradient-hero">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 right-20 w-72 h-72 bg-pink-300 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-pink-200 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <p className="text-pink-600 font-medium text-sm uppercase tracking-widest mb-4">
              New Collection 2026
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
              Elegance in
              <span className="text-gradient-pink block">Every Stitch</span>
            </h1>
            <p className="text-lg text-warm-gray max-w-lg mx-auto lg:mx-0 mb-8 leading-relaxed">
              Discover our curated collection of modest fashion that celebrates your individuality.
              Premium fabrics, timeless designs, and contemporary elegance.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link
                href="/category/abayas"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-pink-500 text-white font-medium hover:bg-pink-600 transition-all hover:shadow-lg hover:shadow-pink-200 hover:-translate-y-0.5"
              >
                Shop Collection
                <ArrowRight size={18} />
              </Link>
              <Link
                href="/category/hijabs-accessories"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full border-2 border-pink-300 text-pink-700 font-medium hover:bg-pink-50 transition-all"
              >
                Explore Hijabs
              </Link>
            </div>
          </div>

          <div className="relative hidden lg:block">
            <div className="relative w-full aspect-[3/4] max-w-md mx-auto">
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-pink-200 to-pink-300 transform rotate-3 shadow-xl" />
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-pink-100 to-pink-200 transform -rotate-2" />
              <div className="relative rounded-3xl bg-gradient-to-br from-pink-50 to-white p-8 h-full flex items-center justify-center shadow-lg">
                <div className="text-center">
                  <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-br from-pink-200 to-pink-400 flex items-center justify-center">
                    <span className="text-white text-4xl font-bold">M</span>
                  </div>
                  <p className="text-pink-800 font-semibold text-lg">Premium Quality</p>
                  <p className="text-pink-600 text-sm mt-1">Crafted with Love</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
