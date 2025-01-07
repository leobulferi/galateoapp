import React from 'react';
import { Header } from '../../components/Layout/Header';
import { LegalFooter } from '../../components/Layout/LegalFooter';
import { FAQContent } from './components/FAQContent';

export function FAQPage() {
  return (
    <div className="min-h-screen bg-background text-white">
      <Header />
      
      <main className="pt-24 pb-16">
        <div className="max-w-3xl mx-auto px-4">
          <FAQContent />
        </div>
      </main>

      <LegalFooter />
    </div>
  );
}