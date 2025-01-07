import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { SignInForm } from './SignInForm';
import { SignUpForm } from './SignUpForm';
import { useAuthRedirect } from '../../hooks/useAuthRedirect';
import { cn } from '../../utils/cn';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AuthModal({ isOpen, onClose }: AuthModalProps) {
  const [isSignIn, setIsSignIn] = useState(true);
  const [isClosing, setIsClosing] = useState(false);

  useAuthRedirect();

  // Handle escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      // Prevent body scroll when modal is open
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      setIsClosing(false);
      onClose();
    }, 200);
  };

  if (!isOpen) return null;

  return (
    <div 
      className={cn(
        "fixed inset-0 z-50 flex items-center justify-center p-4",
        "transition-opacity duration-200",
        isClosing ? "opacity-0" : "opacity-100"
      )}
    >
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/50 backdrop-blur-sm" 
        onClick={handleClose}
      />

      {/* Modal */}
      <div 
        className={cn(
          "relative w-full max-w-md transform transition-all duration-200",
          isClosing ? "scale-95" : "scale-100"
        )}
      >
        {/* Background with gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background/95 to-background/80 backdrop-blur-xl rounded-2xl" />

        {/* Content */}
        <div className="relative bg-transparent rounded-2xl p-8 shadow-xl">
          {/* Close button */}
          <button
            onClick={handleClose}
            className="absolute right-4 top-4 p-2 rounded-full bg-white/5 hover:bg-white/10 
                     transition-colors group"
          >
            <X className="h-4 w-4 text-white/60 group-hover:text-white/90" />
          </button>

          {/* Header */}
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold bg-gradient-to-r from-gold-light via-gold 
                         to-gold-dark bg-clip-text text-transparent mb-2">
              {isSignIn ? 'Welcome Back' : 'Join Galateo'}
            </h2>
            <p className="text-white/60">
              {isSignIn
                ? 'Continue your journey to find love'
                : 'Start your journey to find love'}
            </p>
          </div>

          {/* Form */}
          <div className="relative">
            <div className={cn(
              "transition-all duration-500 ease-in-out transform",
              isSignIn ? "translate-x-0 opacity-100" : "-translate-x-full opacity-0 absolute inset-0"
            )}>
              <SignInForm onClose={handleClose} />
            </div>
            <div className={cn(
              "transition-all duration-500 ease-in-out transform",
              !isSignIn ? "translate-x-0 opacity-100" : "translate-x-full opacity-0 absolute inset-0"
            )}>
              <SignUpForm onClose={handleClose} />
            </div>
          </div>

          {/* Switch form type */}
          <div className="mt-6 text-center">
            <button
              onClick={() => setIsSignIn(!isSignIn)}
              className="text-white/60 hover:text-white text-sm transition-colors"
            >
              {isSignIn ? (
                <span>New to Galateo? <span className="text-gold">Create account</span></span>
              ) : (
                <span>Already have an account? <span className="text-gold">Sign in</span></span>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}