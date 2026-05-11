import Link from 'next/link';

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      {/* Full-width hero banner */}
      <div className="relative w-full h-[500px] sm:h-[550px] lg:h-[620px] bg-gradient-to-r from-pink-100 via-pink-50 to-cream">
        {/* Decorative elements */}
        <div className="absolute top-10 left-10 w-40 h-40 bg-pink-200/30 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-20 w-60 h-60 bg-pink-300/20 rounded-full blur-3xl" />
        <div className="absolute top-1/3 right-1/4 w-32 h-32 bg-pink-100/50 rounded-full blur-2xl" />

        {/* Content */}
        <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-pink-100 rounded-full mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-pink-500 animate-pulse" />
              <span className="text-xs font-semibold text-pink-700 uppercase tracking-wider">New Collection 2026</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-gray-900 leading-[1.1] mb-4">
              Graceful
              <span className="block text-gradient-pink">Elegance</span>
            </h1>

            <p className="text-base sm:text-lg text-warm-gray leading-relaxed mb-4 max-w-md">
              Curated modest fashion for prayers, gatherings & everyday grace
            </p>

            <p className="text-sm text-pink-600 font-medium mb-8">
              Ramadan & Eid Special Collection | Dignified Attire For All Occasions
            </p>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/category/abayas"
                className="inline-flex items-center px-8 py-3.5 bg-pink-600 text-white text-sm font-semibold uppercase tracking-wider rounded-none hover:bg-pink-700 transition-all hover:shadow-lg"
              >
                Shop Now →
              </Link>
              <Link
                href="/category/modest-dresses"
                className="inline-flex items-center px-8 py-3.5 border-2 border-pink-600 text-pink-700 text-sm font-semibold uppercase tracking-wider rounded-none hover:bg-pink-50 transition-all"
              >
                New Arrivals
              </Link>
            </div>
          </div>

          {/* Right decorative product preview */}
          <div className="hidden lg:block absolute right-8 top-1/2 -translate-y-1/2">
            <div className="relative">
              <div className="w-72 h-96 rounded-2xl bg-gradient-to-br from-pink-200 to-pink-300 shadow-2xl shadow-pink-200/50 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-24 h-24 mx-auto rounded-full bg-white/50 flex items-center justify-center mb-4">
                    <span className="text-pink-600 text-3xl font-bold">M</span>
                  </div>
                  <p className="text-white font-semibold text-sm">Premium Modest Fashion</p>
                </div>
              </div>
              <div className="absolute -bottom-4 -left-4 w-20 h-20 rounded-lg bg-pink-400/80 flex items-center justify-center shadow-lg">
                <span className="text-white text-xs font-bold text-center leading-tight">40%<br/>OFF</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
