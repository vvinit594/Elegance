"use client";

import { Navigation } from "./components/Navigation";
import { HeroSection } from "./components/HeroSection";
import { FeaturedCollections } from "./components/FeaturedCollections";
import { AboutBrand } from "./components/AboutBrand";
import { LookbookGallery } from "./components/LookbookGallery";
import { TestimonialsSection } from "./components/TestimonialsSection";
import { ContactSubscribe } from "./components/ContactSubscribe";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen smooth-scroll">
      <Navigation />
      
      <main>
        <HeroSection />
        
        <section id="collections">
          <FeaturedCollections />
        </section>
        
        <section id="about">
          <AboutBrand />
        </section>
        
        <section id="lookbook">
          <LookbookGallery />
        </section>
        
        <TestimonialsSection />
        
        <section id="contact">
          <ContactSubscribe />
        </section>
      </main>
      
      <Footer />
    </div>
  );
}