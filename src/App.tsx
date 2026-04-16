import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import { TrustBar, Features, HowItWorks } from './components/InfoSections';
import { AppPreview, Testimonials, CTASection } from './components/Marketing';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <TrustBar />
        <Features />
        <HowItWorks />
        <AppPreview />
        <Testimonials />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
