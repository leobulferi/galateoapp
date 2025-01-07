import React from 'react';
import { Header } from '../components/Layout/Header';
import { LegalFooter } from '../components/Layout/LegalFooter';
import { HowItWorks } from '../components/Home/HowItWorks';
import { Testimonials } from '../components/Home/Testimonials';

export function AboutPage() {
  return (
    <div className="min-h-screen bg-background text-white">
      <Header />
      
      <main className="pt-24 pb-16">
        <div className="max-w-6xl mx-auto px-4">
          <HowItWorks />
          <Testimonials />
        </div>
      </main>

      <LegalFooter />
    </div>
  );
}