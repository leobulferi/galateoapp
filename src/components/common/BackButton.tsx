import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { cn } from '../../utils/cn';

interface BackButtonProps {
  className?: string;
}

export function BackButton({ className }: BackButtonProps) {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate('/')}
      className={cn(
        "fixed top-8 left-8 p-2 rounded-full bg-white/5 border border-white/10",
        "hover:bg-white/10 transition-all duration-200",
        "text-white/60 hover:text-white",
        className
      )}
      aria-label="Back to home"
    >
      <ArrowLeft className="w-5 h-5" />
    </button>
  );
}