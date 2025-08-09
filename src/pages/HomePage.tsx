import React, { useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import HeroSection from '../components/HeroSection';
import FeaturedListings from '../components/FeaturedListings';
import CategorySection from '../components/CategorySection';
import TestimonialSection from '../components/TestimonialSection';
import HowItWorksSection from '../components/HowItWorksSection';
import SubscriptionPlans from '../components/SubscriptionPlans';
import CtaSection from '../components/CtaSection';
import { useInView } from 'framer-motion';

const HomePage: React.FC = () => {
  const controls = useAnimation();
  
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      if (scrollTop > 50) {
        controls.start({ backgroundColor: 'rgba(255, 255, 255, 0.95)', boxShadow: '0 4px 30px rgba(0, 0, 0, 0.1)', padding: '0.5rem 0' });
      } else {
        controls.start({ backgroundColor: 'transparent', boxShadow: 'none', padding: '1rem 0' });
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [controls]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <Header controls={controls} />
      
      <main className="overflow-hidden">
        <HeroSection />
        <CategorySection />
        <FeaturedListings />
        <HowItWorksSection />
        <TestimonialSection />
        <SubscriptionPlans />
        <CtaSection />
      </main>
      
      <Footer />
    </div>
  );
};

export default HomePage;
