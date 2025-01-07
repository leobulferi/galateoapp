import React from 'react';
import { FAQSection } from './FAQSection';
import { faqData } from '../data/faqData';

export function FAQContent() {
  return (
    <div className="space-y-12">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-gold-light via-gold 
                     to-gold-dark bg-clip-text text-transparent">
          Frequently Asked Questions
        </h1>
        <p className="text-white/60">
          Find answers to common questions about Galateo
        </p>
      </div>

      <div className="space-y-8">
        {Object.entries(faqData).map(([category, questions]) => (
          <FAQSection 
            key={category}
            title={category}
            questions={questions}
          />
        ))}
      </div>
    </div>
  );
}