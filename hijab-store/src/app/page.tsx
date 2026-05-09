import HeroSection from '@/components/HeroSection';
import FeaturedCollections from '@/components/FeaturedCollections';
import FeaturesBar from '@/components/FeaturesBar';
import ProductGrid from '@/components/ProductGrid';
import { products } from '@/lib/data';

export default function Home() {
  const featuredProducts = products.filter((p) => p.featured || p.bestseller);

  return (
    <>
      <HeroSection />
      <FeaturesBar />
      <FeaturedCollections />
      <ProductGrid products={featuredProducts} title="Trending Now" />
    </>
  );
}
