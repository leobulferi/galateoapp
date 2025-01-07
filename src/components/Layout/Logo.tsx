import React from 'react';

export function Logo() {
  return (
    <div className="flex items-center justify-center h-20 overflow-hidden">
      <img 
        src="/galateo-logo.png" 
        alt="Galateo Logo" 
        className="h-60 w-auto object-contain" 
      />
    </div>
  );
}
