import React from 'react';
import { Bot, Heart, Calendar, Sparkles } from 'lucide-react';

const features = [
  {
    icon: Bot,
    title: "AI-Powered Profiles",
    description: "Talk to our AI. Your answers will build the perfect profile in minutes."
  },
  {
    icon: Heart,
    title: "Find the Right Match",
    description: "No swiping. Describe what you want, and we'll show you compatible people."
  },
  {
    icon: Calendar,
    title: "Seamless Date Planning",
    description: "Invite someone, set the time, and we'll pick a great location."
  },
  {
    icon: Sparkles,
    title: "Tailored Experiences",
    description: "Galateo learns what you love to make dating better for you."
  }
];

export function Features() {
  return (
    <section className="py-20 px-4 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background" />
      
      <div className="max-w-6xl mx-auto relative">
        <h2 className="text-3xl font-bold text-center mb-4 bg-gradient-to-r from-gold-light via-gold 
                     to-gold-dark bg-clip-text text-transparent">
          Why Choose Galateo?
        </h2>
        <p className="text-white/60 text-center mb-12 max-w-2xl mx-auto">
          Experience a new way of dating that puts your preferences first and makes meaningful connections effortless.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 
                       hover:bg-white/10 transition-all duration-300 hover:scale-105"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gold-light/20 via-gold/20 
                           to-gold-dark/20 flex items-center justify-center mb-4 group-hover:scale-110 
                           transition-transform duration-300">
                <feature.icon className="w-6 h-6 text-gold" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
              <p className="text-white/60">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}