import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import RatingStrip from '@/components/RatingStrip';
import ServicesSection from '@/components/ServicesSection';
import ProductShowcases from '@/components/ProductShowcases';
import PortfolioSection from '@/components/PortfolioSection';
import AboutAndContact from '@/components/AboutAndContact';
import Footer from '@/components/Footer';

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <RatingStrip />
        <ServicesSection />
        <ProductShowcases />
        <PortfolioSection />
        <AboutAndContact />
      </main>
      <Footer />
    </div>
  );
}
