import React from 'react';

interface PromptTipsProps {
  direction: 'left' | 'right';
}

const prompts = [
  "Find me someone who loves hiking and sunsets.",
  "I want to go on a dinner date with a foodie.",
  "Show me someone who enjoys quiet nights and deep conversations.",
  "Take me to a rooftop bar with live jazz music.",
  "Find a book lover who’s also into yoga.",
  "Match me with someone who wants to explore street food in Milan."
];

export function PromptTips({ direction }: PromptTipsProps) {
  const animationClass = direction === 'left' ? 'animate-scroll-left' : 'animate-scroll-right';

  return (
    <div className="overflow-hidden whitespace-nowrap">
      <div className={`inline-flex gap-4 pr-4 ${animationClass}`}>
        {[...prompts, ...prompts].map((prompt, index) => (
          <button
            key={index}
            className="bg-gray-700 text-gray-300 px-4 py-2 rounded-full text-sm border border-gray-600 shadow-md hover:bg-gray-600 hover:text-white transition-colors"
          >
            {prompt}
          </button>
        ))}
      </div>

      {/* Animazioni */}
      <style>{`
        @keyframes scroll-left {
          0% { transform: translateX(100%); }
          100% { transform: translateX(-100%); }
        }

        @keyframes scroll-right {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }

        .animate-scroll-left {
          animation: scroll-left 40s linear infinite;
        }

        .animate-scroll-right {
          animation: scroll-right 40s linear infinite;
        }
      `}</style>
    </div>
  );
}
