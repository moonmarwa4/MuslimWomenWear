import { notFound } from 'next/navigation';
import ProductGrid from '@/components/ProductGrid';
import { products, categories } from '@/lib/data';
import { Category } from '@/lib/types';

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return categories.map((cat) => ({ slug: cat.slug }));
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const category = categories.find((c) => c.slug === slug);

  if (!category) {
    notFound();
  }

  const categoryProducts = products.filter((p) => p.category === slug as Category);

  return (
    <div>
      {/* Category Header */}
      <section className="bg-gradient-to-r from-pink-100 via-pink-50 to-cream py-10 lg:py-14 border-b border-pink-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-2xl lg:text-4xl font-bold uppercase tracking-wider text-gray-900 mb-3">{category.name}</h1>
          <p className="text-sm text-warm-gray max-w-xl mx-auto">{category.description}</p>
          <div className="mt-4 flex items-center justify-center gap-2 text-xs text-pink-600">
            <span className="w-8 h-px bg-pink-300" />
            <span className="font-medium">{categoryProducts.length} Products</span>
            <span className="w-8 h-px bg-pink-300" />
          </div>
        </div>
      </section>
      <ProductGrid products={categoryProducts} showFilters={true} />
    </div>
  );
}
