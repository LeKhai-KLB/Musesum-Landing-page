"use client";

import { LanguageProvider } from '@/contexts/LanguageContext';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import ExhibitionSection from '@/components/ExhibitionSection';
import NewsVisitingSection from '@/components/NewsVisitingSection';
import CollectionSection from '@/components/CollectionSection';
import MediaLibrary from '@/components/MediaLibrary';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <LanguageProvider>
      <div className="min-h-screen">
        <Header />
        <main>
          <HeroSection />
          <ExhibitionSection />
          <NewsVisitingSection />
          <CollectionSection />
          <MediaLibrary />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}