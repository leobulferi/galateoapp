import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '../../utils/cn';

const faqs = [
  {
    question: "What is Galateo?",
    answer: "Galateo is an innovative dating app that promotes authentic connections and face-to-face dating. Unlike traditional apps, Galateo removes endless swipes and preliminary chats and directly organizes real appointments for users who make matches."
  },
  {
    question: "How does Galateo's matching system work?",
    answer: "Galateo's matching system uses an algorithm that considers both the character and aesthetic aspects of the user profile. You will be shown 5 new potential matches every day; when you find a match, you can invite the person to a date."
  },
  {
    question: "Is it safe to use Galateo?",
    answer: "Yes, user security is a top priority for Galateo. We verify each user by ID and only suggest public and neutral meeting places for the first date, ensuring a safe and comfortable environment."
  },
  {
    question: "Can I use Galateo for free?",
    answer: "Yes! Your first date through Galateo is completely free. After that, you can choose between paying per date (€3) or subscribing monthly (€19.99) or annually (€169.99) for unlimited dates."
  },
  {
    question: "How can I contact Galateo support?",
    answer: "For any questions or assistance, you can contact us at supporto@galateoapp.com. Our team is ready to assist you."
  }
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-16 px-4 relative" id="faq">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/95 to-background" />
      
      <div className="max-w-2xl mx-auto relative">
        <h2 className="text-2xl font-bold text-center mb-8 bg-gradient-to-r from-gold-light via-gold 
                     to-gold-dark bg-clip-text text-transparent">
          FAQ
        </h2>

        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="rounded-lg border border-white/10 bg-white/5 backdrop-blur-sm overflow-hidden
                       transition-all duration-300 hover:border-gold/30"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-4 py-3 flex items-center justify-between text-left"
              >
                <span className="text-base font-medium text-white">{faq.question}</span>
                <ChevronDown 
                  className={cn(
                    "w-4 h-4 text-gold transition-transform duration-300",
                    openIndex === index ? "rotate-180" : ""
                  )} 
                />
              </button>
              
              <div 
                className={cn(
                  "px-4 transition-all duration-300 overflow-hidden",
                  openIndex === index ? "pb-3 max-h-48" : "max-h-0"
                )}
              >
                <p className="text-sm text-white/60 leading-relaxed">{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}