import React from 'react';
import { BlogHero } from '../components/Blog/BlogHero';
import { BlogFeed } from '../components/Blog/BlogFeed';


const BlogPage: React.FC = () => {
  return (
    <main className="min-h-screen bg-white text-neutral-900 antialiased selection:bg-neutral-900 selection:text-white">
      {/* 1. Header Filter Hub */}
      <BlogHero />

      {/* 2. Main Article Stream Grid */}
      <BlogFeed />
    </main>
  );
};

export default BlogPage;