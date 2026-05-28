import React from 'react';
import { PodcastHero } from '../components/Podcast/PodcastHero';
import { PodcastFeed } from '../components/Podcast/PodcastFeed';
import { PodcastSubscribe } from '../components/Podcast/PodcastSubscribe';

const PodcastPage: React.FC = () => {
  return (
    <main className="min-h-screen bg-white text-neutral-900 antialiased selection:bg-neutral-900 selection:text-white">
      {/* 1. Header Navigation & Category Switchers */}
      <PodcastHero />

      {/* 2. Main Iterative Audio Feed List Container */}
      <PodcastFeed />

      {/* 3. Global Platform Sync Widget Section */}
      <PodcastSubscribe />
    </main>
  );
};

export default PodcastPage;