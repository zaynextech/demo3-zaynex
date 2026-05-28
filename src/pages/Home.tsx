import React from 'react';
import { HeroSection } from '../components/Home/HeroSection';
import { FeaturedSection } from '../components/Home/FeaturedSection';
import { TopPodcastsSection } from '../components/Home/TopPodcastsSection';
import { EssentialEpisodesSection } from '../components/Home/EssentialEpisodesSection';


const Home: React.FC = () => {
  return (
    <main className="min-h-screen bg-white text-neutral-900 antialiased selection:bg-neutral-900 selection:text-white">
      {/* 1. Hero Content Block */}
      <HeroSection />

      {/* 2. Highlight Focus Split Layout Section */}
      <FeaturedSection />

      {/* 3. Slider Content Carousel Segment */}
      <TopPodcastsSection />

      {/* 4. Portfolio Grid Showcase Block */}
      <EssentialEpisodesSection />
    </main>
  );
};

export default Home;