import React from 'react';
import { FAQItem } from './FAQItem';
import type { FAQ } from '../types';

interface FAQSectionProps {
  title: string;
  questions: FAQ[];
}

export function FAQSection({ title, questions }: FAQSectionProps) {
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-semibold text-white">
        {title}
      </h2>
      
      <div className="space-y-3">
        {questions.map((faq, index) => (
          <FAQItem
            key={index}
            question={faq.question}
            answer={faq.answer}
          />
        ))}
      </div>
    </div>
  );
}