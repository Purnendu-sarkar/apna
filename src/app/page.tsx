import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import HeroSection from '@/components/sections/HeroSection';
import JobCategoriesSection from '@/components/sections/JobCategoriesSection';
import FeaturedJobsSection from '@/components/sections/FeaturedJobsSection';
import TrustedCompaniesSection from '@/components/sections/TrustedCompaniesSection';
import AppDownloadSection from '@/components/sections/AppDownloadSection';
import TestimonialsSection from '@/components/sections/TestimonialsSection';
import FAQSection from '@/components/sections/FAQSection';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <HeroSection />
      <JobCategoriesSection />
      <FeaturedJobsSection />
      <TrustedCompaniesSection />
      <AppDownloadSection />
      <TestimonialsSection />
      <FAQSection />
      <Footer />
    </div>
  );
}