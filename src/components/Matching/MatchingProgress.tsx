import React from 'react';
import { Sparkles } from 'lucide-react';

export function MatchingProgress() {
  return (
    <div className="text-center space-y-6">
      <div className="relative w-24 h-24 mx-auto">
        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-gold-light via-gold to-gold-dark 
                     animate-pulse-slow" />
        <div className="absolute inset-2 rounded-full bg-background flex items-center justify-center">
          <Sparkles className="w-8 h-8 text-gold animate-pulse" />
        </div>
      </div>
      
      <div className="space-y-2">
        <h3 className="text-xl font-semibold text-white">Finding Your Perfect Match</h3>
        <p className="text-white/60">Using AI to analyze preferences and compatibility...</p>
      </div>
    </div>
  );
}