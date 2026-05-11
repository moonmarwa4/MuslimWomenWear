import HeroSection from '@/components/HeroSection';
import CouponSection from '@/components/CouponSection';
import FeaturedCollections from '@/components/FeaturedCollections';
import PromoBanners from '@/components/PromoBanners';
import SaleSection from '@/components/SaleSection';
import TrendBanner from '@/components/TrendBanner';
import TabbedProducts from '@/components/TabbedProducts';
import NewsletterSection from '@/components/NewsletterSection';

export default function Home() {
  return (
    <>
      <HeroSection />
      <CouponSection />
      <FeaturedCollections />
      <PromoBanners />
      <SaleSection />
      <TrendBanner />
      <TabbedProducts />
      <NewsletterSection />
    </>
  );
}
