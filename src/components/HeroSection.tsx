import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="relative">
      {/* Main Hero */}
      <div className="relative h-[85vh] min-h-[600px] max-h-[900px] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1590073242678-70ee3fc28e8e?w=1600&q=80)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-stone-900/80 via-stone-900/50 to-transparent" />

        <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 flex items-center">
          <div className="max-w-xl">
            <span className="inline-block px-4 py-1.5 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-white/90 text-xs tracking-wider uppercase mb-6">
              New Collection 2026
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif text-white leading-tight mb-4">
              Modest.
              <br />
              Elegant.
              <br />
              <span className="italic text-stone-300">
                Unmistakably yours.
              </span>
            </h1>
            <p className="text-lg text-stone-300 mb-8 max-w-md leading-relaxed">
              Abayas that move with you — from prayer to gatherings to the
              moments you&apos;ll never forget.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/collections/abayas"
                className="inline-flex items-center px-8 py-3.5 bg-white text-stone-900 text-sm font-medium rounded-full hover:bg-stone-100 transition-colors"
              >
                Shop Abayas
              </Link>
              <Link
                href="/collections/new-arrivals"
                className="inline-flex items-center px-8 py-3.5 bg-transparent text-white text-sm font-medium rounded-full border border-white/40 hover:bg-white/10 transition-colors"
              >
                New Arrivals
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Category Cards */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 -mt-20 relative z-10 pb-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-5">
          {[
            {
              title: "Abayas",
              subtitle: "From $19.90",
              href: "/collections/abayas",
              image:
                "https://images.unsplash.com/photo-1590073242678-70ee3fc28e8e?w=400&q=80",
            },
            {
              title: "Hijabs",
              subtitle: "From $9.90",
              href: "/collections/hijabs",
              image:
                "https://images.unsplash.com/photo-1621184455862-c163dfb30e0f?w=400&q=80",
            },
            {
              title: "Dresses",
              subtitle: "From $29.00",
              href: "/collections/dresses",
              image:
                "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&q=80",
            },
            {
              title: "Accessories",
              subtitle: "From $6.90",
              href: "/collections/accessories",
              image:
                "https://images.unsplash.com/photo-1611085583191-a3b181a88401?w=400&q=80",
            },
          ].map((cat) => (
            <Link
              key={cat.title}
              href={cat.href}
              className="group relative h-48 md:h-56 rounded-xl overflow-hidden shadow-lg"
            >
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                style={{ backgroundImage: `url(${cat.image})` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-900/80 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <h3 className="text-white font-semibold text-base">
                  {cat.title}
                </h3>
                <p className="text-stone-300 text-xs mt-0.5">{cat.subtitle}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
