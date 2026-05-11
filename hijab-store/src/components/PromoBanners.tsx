import Link from 'next/link';

export default function PromoBanners() {
  return (
    <section className="py-8 lg:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-4">
          {/* Left: Sale Banner */}
          <Link
            href="/category/abayas"
            className="group relative overflow-hidden rounded-xl h-48 sm:h-56 bg-gradient-to-br from-pink-500 to-pink-700 flex items-center justify-center"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-pink-600/90 to-transparent" />
            <div className="relative text-center px-6">
              <p className="text-pink-100 text-xs font-semibold uppercase tracking-widest mb-2">Limited Time</p>
              <h3 className="text-white text-3xl sm:text-4xl font-black mb-1">ALL 40% OFF</h3>
              <p className="text-pink-100 text-sm font-medium mb-3">Use Code: MODESTA40</p>
              <span className="inline-block px-5 py-2 bg-white text-pink-700 text-xs font-bold uppercase tracking-wider hover:bg-pink-50 transition-colors">
                Shop Now
              </span>
            </div>
            <div className="absolute -right-8 -bottom-8 w-32 h-32 rounded-full bg-white/10" />
            <div className="absolute -right-4 -top-4 w-20 h-20 rounded-full bg-white/5" />
          </Link>

          {/* Right: Flash Sale Banner */}
          <Link
            href="/category/modest-dresses"
            className="group relative overflow-hidden rounded-xl h-48 sm:h-56 bg-gradient-to-br from-pink-100 to-pink-200 flex items-center justify-center border border-pink-200"
          >
            <div className="relative text-center px-6">
              <p className="text-pink-600 text-xs font-semibold uppercase tracking-widest mb-2">Flash Sale ⚡</p>
              <h3 className="text-pink-800 text-3xl sm:text-4xl font-black mb-1">DOWN TO $19.99</h3>
              <p className="text-pink-600 text-sm font-medium mb-3">Prices you won&apos;t believe</p>
              <span className="inline-block px-5 py-2 bg-pink-600 text-white text-xs font-bold uppercase tracking-wider hover:bg-pink-700 transition-colors">
                Shop Deals
              </span>
            </div>
            <div className="absolute -left-6 -bottom-6 w-24 h-24 rounded-full bg-pink-300/30" />
            <div className="absolute right-4 top-4 w-16 h-16 rounded-full bg-pink-300/20" />
          </Link>
        </div>
      </div>
    </section>
  );
}
