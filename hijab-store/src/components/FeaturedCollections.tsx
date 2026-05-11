import Link from 'next/link';
import { categories } from '@/lib/data';

export default function FeaturedCollections() {
  const categoryIcons = ['✦', '◆', '❋', '✧', '○'];

  return (
    <section className="py-14 lg:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-2xl lg:text-3xl font-bold uppercase tracking-wider text-gray-900 mb-2">
            Shop by Category
          </h2>
          <p className="text-sm text-warm-gray">
            Explore our carefully curated collections designed to celebrate modesty with style
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 lg:gap-4">
          {categories.map((category, index) => (
            <Link
              key={category.slug}
              href={`/category/${category.slug}`}
              className="group relative overflow-hidden rounded-xl aspect-[3/4] bg-gradient-to-b from-pink-100 to-pink-200"
            >
              {/* Background gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-pink-900/60 via-pink-800/20 to-transparent" />

              {/* Decorative circle */}
              <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-full bg-white/20 group-hover:scale-125 transition-transform duration-500 flex items-center justify-center">
                <span className="text-white text-2xl">{categoryIcons[index]}</span>
              </div>

              {/* Text overlay */}
              <div className="absolute bottom-0 inset-x-0 p-4 text-center">
                <h3 className="text-white font-bold text-sm sm:text-base uppercase tracking-wider mb-1">
                  {category.name}
                </h3>
                <span className="inline-flex items-center text-white/80 text-xs font-medium group-hover:text-white transition-colors">
                  Shop Now →
                </span>
              </div>

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-pink-600/0 group-hover:bg-pink-600/10 transition-all duration-300" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
