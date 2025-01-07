import React from 'react';
import { MessageSquare, Heart, Users } from 'lucide-react';

const features = [
  {
    icon: MessageSquare,
    title: 'Natural Conversation',
    description: 'Tell us your preferences in your own words'
  },
  {
    icon: Heart,
    title: 'Smart Matching',
    description: 'AI-powered matching based on your criteria'
  },
  {
    icon: Users,
    title: 'Quality Matches',
    description: 'Connect with verified, compatible profiles'
  }
];

export function WelcomeSection() {
  return (
    <div className="text-center max-w-3xl mx-auto px-4 py-16">
      <h1 className="text-4xl md:text-5xl font-bold text-primary mb-6">
        Find Your Perfect Match with AI
      </h1>
      <p className="text-white/90 text-lg mb-12">
        Experience dating reimagined through the power of artificial intelligence
      </p>
      
      <div className="grid md:grid-cols-3 gap-8 mb-12">
        {features.map((feature, index) => (
          <div key={index} className="p-6 rounded-xl bg-white/5 backdrop-blur-sm">
            <feature.icon className="h-8 w-8 text-primary mx-auto mb-4" />
            <h3 className="text-white font-semibold mb-2">{feature.title}</h3>
            <p className="text-secondary">{feature.description}</p>
          </div>
        ))}
      </div>

      <button className="px-8 py-4 bg-primary text-background rounded-full font-semibold hover:bg-primary/90 transition-colors">
        Start Matching
      </button>
    </div>
  );
}