import React from 'react';
import { PagesHero } from '../components/PagesComponents/PagesHero';
import { PagesGrid } from '../components/PagesComponents/PagesGrid';
import { PagesUtilities } from '../components/PagesComponents/PagesUtilities';

const PagesDirectory: React.FC = () => {
  return (
    <main className="min-h-screen bg-white text-neutral-900 antialiased selection:bg-neutral-900 selection:text-white">
      {/* 1. Page Header Block */}
      <PagesHero />

      {/* 2. Page Multi-Grid Grid Index */}
      <PagesGrid />

      {/* 3. Bottom Peripheral Utilities System Links */}
      <PagesUtilities />
    </main>
  );
};

export default PagesDirectory;