import HeroSection from "@/components/home/HeroSection";
import TickerBar from "@/components/home/TickerBar";
import FeaturesSection from "@/components/home/FeaturesSection";
import BrandsSection from "@/components/home/BrandsSection";
import CTASection from "@/components/home/CTASection";
import Footer from "@/components/home/Footer";
import Navbar from "@/components/home/Navbar";
import CategoriesSection from "@/components/home/CategoriesSection";
import ShippingSection from "@/components/home/ShippingSection";
import HowItWorks from "@/components/home/HowItWorks";
export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return (
    <main>
      <Navbar locale={locale} />
      <HeroSection locale={locale} />
      <TickerBar locale={locale}/>
      <FeaturesSection locale={locale}/>
      <BrandsSection locale={locale} />
      <CTASection locale={locale} />
      <CategoriesSection locale={locale} />
      <ShippingSection locale={locale} />
      <HowItWorks locale={locale} />
      <Footer locale={locale} />
    </main>
  );
}
