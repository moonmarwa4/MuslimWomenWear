import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { categories } from '@/lib/data';

export default function FeaturedCollections() {
  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Shop by Category
          </h2>
          <p className="text-warm-gray max-w-2xl mx-auto">
            Explore our carefully curated collections designed to celebrate modesty with style
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 lg:gap-6">
          {categories.map((category, index) => (
            <Link
              key={category.slug}
              href={`/category/${category.slug}`}
              className={`group relative overflow-hidden rounded-2xl ${
                index === 0 ? 'col-span-2 lg:col-span-2 row-span-2' : ''
              }`}
            >
              <div
                className={`${
                  index === 0 ? 'aspect-square' : 'aspect-[3/4]'
                } bg-gradient-to-br from-pink-100 via-pink-50 to-white flex items-center justify-center border border-pink-100 group-hover:border-pink-300 transition-all duration-300`}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-pink-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="text-center p-4 relative z-10">
                  <div className={`${index === 0 ? 'w-20 h-20' : 'w-12 h-12'} mx-auto mb-3 rounded-full bg-gradient-to-br from-pink-200 to-pink-400 flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <span className={`text-white font-bold ${index === 0 ? 'text-2xl' : 'text-sm'}`}>
                      {category.name.charAt(0)}
                    </span>
                  </div>
                  <h3 className={`font-semibold text-gray-900 group-hover:text-pink-700 transition-colors ${index === 0 ? 'text-lg' : 'text-sm'}`}>
                    {category.name}
                  </h3>
                  <p className={`text-warm-gray mt-1 ${index === 0 ? 'text-sm' : 'text-xs'} line-clamp-2`}>
                    {category.description}
                  </p>
                  <span className="inline-flex items-center gap-1 text-pink-600 text-xs font-medium mt-2 group-hover:gap-2 transition-all">
                    Shop Now <ArrowRight size={12} />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
