import React from 'react';
import { AnimatedHeadline } from './AnimatedHeadline';
import { Bot } from 'lucide-react';

export function Hero() {
  return (
    <div className="text-center max-w-3xl mx-auto px-4 pb-24"> {/* Increased bottom padding */}
      <div className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full 
                   bg-white/5 backdrop-blur-sm mb-6">
        <Bot className="w-4 h-4 text-gold-light" />
        <span className="text-sm font-medium text-white/80">AI-Powered Dating Assistant</span>
      </div>

      <AnimatedHeadline 
        words={["Search.", "Match.", "Meet."]}
        className="bg-clip-text mb-4"
      />

      <p className="text-white/80 text-lg leading-relaxed">
        Experience dating reimagined through advanced AI. Simply describe your ideal date,
        and our intelligent system will find your perfect match in real-time.
      </p>
    </div>
  );
}