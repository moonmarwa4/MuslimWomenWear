import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { products } from "@/lib/products";
import ProductCard from "./ProductCard";

interface CategoryShowcaseProps {
  title: string;
  subtitle: string;
  category: string;
  ctaText: string;
  ctaHref: string;
  bgColor?: string;
}

export default function CategoryShowcase({
  title,
  subtitle,
  category,
  ctaText,
  ctaHref,
  bgColor = "bg-white",
}: CategoryShowcaseProps) {
  const categoryProducts = products
    .filter((p) => p.category === category)
    .slice(0, 4);

  return (
    <section className={`py-16 md:py-20 ${bgColor}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-sm text-stone-400 uppercase tracking-wider mb-2">
              {subtitle}
            </p>
            <h2 className="text-3xl md:text-4xl font-serif text-stone-800">
              {title}
            </h2>
          </div>
          <Link
            href={ctaHref}
            className="inline-flex items-center gap-2 text-sm font-medium text-stone-600 hover:text-stone-900 transition-colors group"
          >
            {ctaText}
            <ArrowRight
              size={16}
              className="group-hover:translate-x-1 transition-transform"
            />
          </Link>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-8 md:gap-x-6 md:gap-y-10">
          {categoryProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
