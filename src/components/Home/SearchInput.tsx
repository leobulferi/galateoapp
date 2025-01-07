import React from 'react';
import { PromptTips } from './PromptTips';

export function SearchInput() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-4 space-y-8 relative">
      {/* Prompt Tips Scorrevoli Sopra */}
      <div className="absolute top-8 w-full">
        <PromptTips direction="left" />
      </div>

      {/* Campo di Input */}
      <div className="w-full max-w-lg z-10">
        <input
          className="w-full bg-gray-800 text-white rounded-lg px-6 py-4 border border-gray-700 placeholder-gray-400 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary shadow-lg"
          placeholder="Describe your perfect date..."
        />
      </div>

      {/* Prompt Tips Scorrevoli Sotto */}
      <div className="absolute bottom-8 w-full">
        <PromptTips direction="right" />
      </div>
    </div>
  );
}
