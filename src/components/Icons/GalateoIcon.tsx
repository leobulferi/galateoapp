import React from 'react';

interface GalateoIconProps {
  className?: string;
}

export function GalateoIcon({ className = "h-5 w-5" }: GalateoIconProps) {
  return (
    <svg 
      width="24" 
      height="24" 
      viewBox="0 0 24 24" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
        fill="currentColor"
        className="text-gold"
      />
      <path
        d="M12 7v9M12 7C9.5 4.5 7.5 5 6 7s0 4.5 2.5 6L12 16"
        stroke="currentColor"
        strokeOpacity="0.5"
        strokeWidth="1"
        className="text-gold-light"
      />
    </svg>
  );
}