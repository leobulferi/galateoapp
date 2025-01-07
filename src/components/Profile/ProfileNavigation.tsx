import React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { cn } from '../../utils/cn';

interface ProfileNavigationProps {
  onNext: () => void;
  onBack: () => void;
  isLastStep?: boolean;
  isNavigating?: boolean;
  className?: string;
}

export function ProfileNavigation({
  onNext,
  onBack,
  isLastStep,
  isNavigating,
  className
}: ProfileNavigationProps) {
  return (
    <div className={cn("flex justify-between gap-4", className)}>
      <button
        type="button"
        onClick={onBack}
        disabled={isNavigating}
        className="px-6 py-2 rounded-lg bg-white/10 text-white hover:bg-white/20 
                 transition-colors flex items-center gap-2"
      >
        <ArrowLeft className="w-4 h-4" />
        Back
      </button>

      <button
        type="submit"
        disabled={isNavigating}
        className="px-6 py-2 rounded-lg bg-gradient-to-r from-gold-light via-gold 
                 to-gold-dark text-background hover:shadow-[0_0_20px_rgba(212,175,55,0.3)] 
                 transition-all flex items-center gap-2"
      >
        {isNavigating ? (
          'Saving...'
        ) : (
          <>
            {isLastStep ? 'Complete Profile' : 'Continue'}
            <ArrowRight className="w-4 h-4" />
          </>
        )}
      </button>
    </div>
  );
}