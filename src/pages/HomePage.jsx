
import Hero from '../components/home/Hero';
import BenefitsSection from '../components/home/BenefitsSection';
import CategorySection from '../components/home/CategorySection';
import FeaturedProducts from '../components/home/FeaturedProducts';
import ShopBySpace from '../components/home/ShopBySpace';
import PlantFinderBanner from '../components/home/PlantFinderBanner';

function HomePage() {
  return (
    <main className="home-page">
      <Hero />
      <BenefitsSection />
      <CategorySection />
      <FeaturedProducts />
      <ShopBySpace />
      <PlantFinderBanner />
    </main>
  );
}

export default HomePage;
