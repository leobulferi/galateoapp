import React from 'react';

export function TypingIndicator() {
  return (
    <div className="flex justify-start">
      <div className="bg-white/10 rounded-2xl px-4 py-2 text-white rounded-bl-none">
        <span className="inline-flex gap-1">
          <span className="animate-bounce">●</span>
          <span className="animate-bounce delay-100">●</span>
          <span className="animate-bounce delay-200">●</span>
        </span>
      </div>
    </div>
  );
}