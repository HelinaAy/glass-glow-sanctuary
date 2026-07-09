import Header from '@/components/Header';
import Hero from '@/components/Hero';
import FeaturedCategories from '@/components/FeaturedCategories';
import BestsellersCarousel from '@/components/BestsellersCarousel';
import SkinQuiz from '@/components/SkinQuiz';
import BlogGrid from '@/components/BlogGrid';
import Newsletter from '@/components/Newsletter';
import Footer from '@/components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main>
        <Hero />
        <FeaturedCategories />
        <BestsellersCarousel />
        <SkinQuiz />
        <BlogGrid />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
}

export default App;
