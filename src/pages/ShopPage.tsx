import React from 'react';
import { ShopHero } from '../components/Shop/ShopHero';
import { ShopGrid } from '../components/Shop/ShopGrid';
import { ShopBenefits } from '../components/Shop/ShopBenefits';


const ShopPage: React.FC = () => {
  return (
    <main className="min-h-screen bg-white text-neutral-900 antialiased selection:bg-neutral-900 selection:text-white">
      {/* 1. Shop Filter Header Menu */}
      <ShopHero />

      {/* 2. Primary Inventory Product Grid Collection */}
      <ShopGrid />

      {/* 3. Bottom Commerce Support Ribbons */}
      <ShopBenefits />
    </main>
  );
};

export default ShopPage;