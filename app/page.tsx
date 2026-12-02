import Header from '@/components/Header';
import Hero from '@/components/Hero';
import ProductSection from '@/components/ProductSection';
import AboutSection from '@/components/AboutSection';
import TestimonialSection from '@/components/TestimonialSection';
import FAQSection from '@/components/FAQSection';
import Footer from '@/components/Footer';
import AdminToolbar from '@/components/AdminToolbar';

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <ProductSection />
      <AboutSection />
      <TestimonialSection />
      <FAQSection />
      <Footer />
      <AdminToolbar />
    </main>
  );
}
