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
      <section className="gradient-pink py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-4">{category.name}</h1>
          <p className="text-warm-gray max-w-2xl mx-auto text-lg">{category.description}</p>
        </div>
      </section>
      <ProductGrid products={categoryProducts} showFilters={true} />
    </div>
  );
}
