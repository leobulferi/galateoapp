import React from 'react';
import { MessageSquare } from 'lucide-react';

export function Footer() {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-gradient-to-t from-background via-background/95 
                  to-transparent py-4">
      <div className="max-w-4xl mx-auto px-4 flex items-center justify-between">
        <p className="text-white/60">Ready to meet someone special?</p>
        <button className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-gold-light 
                        via-gold to-gold-dark text-background rounded-full font-medium 
                        hover:shadow-[0_0_20px_rgba(212,175,55,0.3)] transition-all duration-300">
          <MessageSquare className="w-4 h-4" />
          Start Now
        </button>
      </div>
    </div>
  );
}