import React from 'react';
import HeroSection from '../components/HeroSection';
import FeaturedPrompts from '../components/FeaturedPrompts';
import CategoryGrid from '../components/CategoryGrid';

const Home: React.FC = () => {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <FeaturedPrompts />
      <CategoryGrid />
    </div>
  );
};

export default Home;