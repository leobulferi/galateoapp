import React from 'react';
import { Check } from 'lucide-react';
import { cn } from '../../../utils/cn';

interface StepIndicatorProps {
  currentStep: number;
  totalSteps: number;
}

export function StepIndicator({ currentStep, totalSteps }: StepIndicatorProps) {
  return (
    <div className="flex items-center justify-center gap-3">
      {Array.from({ length: totalSteps }).map((_, index) => {
        const isCompleted = index < currentStep;
        const isCurrent = index === currentStep;
        
        return (
          <div
            key={index}
            className={cn(
              "relative h-3 transition-all duration-300",
              isCompleted ? "w-8" : isCurrent ? "w-6" : "w-3"
            )}
          >
            <div className={cn(
              "absolute inset-0 rounded-full transition-all duration-300",
              isCompleted 
                ? "bg-gradient-to-r from-gold-light via-gold to-gold-dark" 
                : isCurrent 
                  ? "bg-white" 
                  : "bg-white/20"
            )}>
              {isCompleted && (
                <Check className="absolute -right-1 -top-1 w-4 h-4 text-background" />
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}