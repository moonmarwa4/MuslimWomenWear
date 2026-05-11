import Link from 'next/link';

export default function TrendBanner() {
  return (
    <section className="py-10 lg:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl h-72 sm:h-80 lg:h-96 bg-gradient-to-r from-pink-200 via-pink-100 to-cream">
          {/* Decorative elements */}
          <div className="absolute top-6 right-8 text-pink-300 text-4xl">☪</div>
          <div className="absolute bottom-10 left-10 w-16 h-16 rounded-full bg-pink-300/30 blur-xl" />
          <div className="absolute top-1/4 right-1/4 w-24 h-24 rounded-full bg-pink-200/40 blur-2xl" />

          {/* Content */}
          <div className="relative h-full flex items-center justify-center text-center px-6">
            <div>
              <div className="flex items-center justify-center gap-2 mb-3">
                <span className="w-8 h-px bg-pink-400" />
                <span className="text-xs font-semibold text-pink-600 uppercase tracking-[0.3em]">Shop by Trend</span>
                <span className="w-8 h-px bg-pink-400" />
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-pink-900 mb-3">
                Blessed Traditions
              </h2>
              <p className="text-sm sm:text-base text-pink-700/80 max-w-lg mx-auto mb-8">
                Curated fan-favorite outfits to embrace faith, gratitude, and festive togetherness
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <Link
                  href="/category/prayer-wear"
                  className="px-5 py-2.5 bg-pink-600 text-white text-xs font-semibold uppercase tracking-wider hover:bg-pink-700 transition-colors"
                >
                  Eid Collection
                </Link>
                <Link
                  href="/category/matching-sets"
                  className="px-5 py-2.5 border border-pink-600 text-pink-700 text-xs font-semibold uppercase tracking-wider hover:bg-pink-50 transition-colors"
                >
                  Family Gathering
                </Link>
                <Link
                  href="/category/abayas"
                  className="px-5 py-2.5 border border-pink-600 text-pink-700 text-xs font-semibold uppercase tracking-wider hover:bg-pink-50 transition-colors"
                >
                  Elegant Style
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
