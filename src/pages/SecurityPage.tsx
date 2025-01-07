import React from 'react';
import { Header } from '../components/Layout/Header';
import { LegalFooter } from '../components/Layout/LegalFooter';
import { SecuritySection } from '../components/Home/SecuritySection';

export function SecurityPage() {
  return (
    <div className="min-h-screen bg-background text-white">
      <Header />
      
      <main className="pt-24 pb-16">
        <div className="max-w-6xl mx-auto px-4">
          <SecuritySection />
        </div>
      </main>

      <LegalFooter />
    </div>
  );
}