import React from 'react';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import LogoMarquee from '@/components/LogoMarquee';
import TrendingCourses from '@/components/TrendingCourses';
import StatsSection from '@/components/StatsSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import FAQSection from '@/components/FAQSection';
import CTABanner from '@/components/CTABanner';
import Footer from '@/components/Footer';

console.log('Coursera clone loaded — rendering page');

const Index: React.FC = () => {
  return (
    <div className="w-full">
      <Navbar />
      <HeroSection />
      <LogoMarquee />
      <TrendingCourses />
      <StatsSection />
      <TestimonialsSection />
      <FAQSection />
      <CTABanner />
      <Footer />
    </div>
  );
};

export default Index;