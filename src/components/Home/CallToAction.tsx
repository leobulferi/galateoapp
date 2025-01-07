import React, { useState } from 'react';
import { CreateProfileButton } from '../common/CreateProfileButton';
import { AuthModal } from '../Auth/AuthModal';

export function CallToAction() {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  return (
    <section className="py-20 px-4 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/95 to-background" />
      
      <div className="max-w-4xl mx-auto text-center relative">
        <h2 className="text-3xl md:text-4xl font-bold mb-6 bg-gradient-to-r from-gold-light via-gold 
                     to-gold-dark bg-clip-text text-transparent">
          Don't wait—start your journey now
        </h2>
        <p className="text-white/60 mb-8 text-lg">
          Your perfect match is just a conversation away
        </p>
        
        <CreateProfileButton onAuthRequired={() => setIsAuthModalOpen(true)} />
      </div>

      <AuthModal 
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
      />
    </section>
  );
}