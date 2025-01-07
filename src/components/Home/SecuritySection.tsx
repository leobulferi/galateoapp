import React from 'react';
import { Shield, UserCheck, Lock, Award } from 'lucide-react';

const securityFeatures = [
  {
    icon: Shield,
    title: "Verified Profiles",
    description: "Every profile is manually reviewed and verified for authenticity"
  },
  {
    icon: UserCheck,
    title: "Background Checks",
    description: "Optional background verification for enhanced safety"
  },
  {
    icon: Lock,
    title: "Data Protection",
    description: "Your data is encrypted and protected with military-grade security"
  },
  {
    icon: Award,
    title: "Safe Dating Pledge",
    description: "Our community guidelines ensure respectful interactions"
  }
];

export function SecuritySection() {
  return (
    <section className="py-20 px-4 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/95 to-background" />
      
      <div className="max-w-6xl mx-auto relative">
        <h2 className="text-3xl font-bold text-center mb-4 bg-gradient-to-r from-gold-light via-gold 
                     to-gold-dark bg-clip-text text-transparent">
          Your Safety is Our Priority
        </h2>
        <p className="text-white/60 text-center mb-12 max-w-2xl mx-auto">
          We've implemented comprehensive security measures to ensure a safe dating experience
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {securityFeatures.map((feature, index) => (
            <div
              key={index}
              className="relative group"
            >
              {/* Connector Line */}
              {index < securityFeatures.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-full w-full h-0.5 
                             bg-gradient-to-r from-gold/20 to-transparent -z-10" />
              )}
              
              {/* Feature Content */}
              <div className="relative z-10 text-center">
                <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-gold-light/20 
                             via-gold/20 to-gold-dark/20 flex items-center justify-center mb-4 
                             group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="w-8 h-8 text-gold" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-white/60">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}