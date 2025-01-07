import React from 'react';
import { MessageSquare, Sparkles, Heart, Calendar } from 'lucide-react';

const steps = [
  {
    icon: MessageSquare,
    title: "Describe Your Perfect Date",
    description: "Tell our AI what you're looking for in your own words - no endless forms to fill."
  },
  {
    icon: Sparkles,
    title: "AI Finds Your Matches",
    description: "Our advanced AI analyzes your preferences to find truly compatible people."
  },
  {
    icon: Heart,
    title: "Connect Meaningfully",
    description: "No swiping - just genuine connections based on shared interests and compatibility."
  },
  {
    icon: Calendar,
    title: "Plan Your Date",
    description: "Let AI help you plan the perfect first date based on both your preferences."
  }
];

export function HowItWorks() {
  return (
    <section className="py-20 px-4 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/95 to-background" />
      
      <div className="max-w-6xl mx-auto relative">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-gold-light via-gold 
                       to-gold-dark bg-clip-text text-transparent">
            How Galateo Works
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto">
            Experience a smarter way to date with our AI-powered matching system
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step) => (
            <div
              key={step.title}
              className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm
                       hover:bg-white/10 transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gold-light/20 via-gold/20 
                           to-gold-dark/20 flex items-center justify-center mb-4 group-hover:scale-110 
                           transition-transform duration-300">
                <step.icon className="w-6 h-6 text-gold" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">{step.title}</h3>
              <p className="text-white/60">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}