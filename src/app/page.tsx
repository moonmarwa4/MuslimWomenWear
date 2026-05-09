import HeroSection from "@/components/HeroSection";
import FeaturedProducts from "@/components/FeaturedProducts";
import FlashSale from "@/components/FlashSale";
import CategoryShowcase from "@/components/CategoryShowcase";
import ShippingBanner from "@/components/ShippingBanner";
import Reviews from "@/components/Reviews";

export default function Home() {
  return (
    <>
      <HeroSection />
      <FeaturedProducts />
      <FlashSale />
      <CategoryShowcase
        title="Hijabs & Scarves"
        subtitle="Head Coverings"
        category="hijabs"
        ctaText="Shop All Hijabs"
        ctaHref="/collections/hijabs"
        bgColor="bg-stone-50"
      />
      <ShippingBanner />
      <CategoryShowcase
        title="Modest Dresses"
        subtitle="Everyday Elegance"
        category="dresses"
        ctaText="Shop All Dresses"
        ctaHref="/collections/dresses"
      />
      <Reviews />
    </>
  );
}
