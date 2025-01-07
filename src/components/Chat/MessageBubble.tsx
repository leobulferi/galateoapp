import React from 'react';
import { Bot } from 'lucide-react';

interface MessageBubbleProps {
  text: string;
  isUser: boolean;
  isFirst?: boolean;
}

export function MessageBubble({ text, isUser, isFirst }: MessageBubbleProps) {
  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`max-w-[80%] rounded-lg p-3 ${
          isUser
            ? 'bg-primary/90 text-background rounded-br-none'
            : 'bg-white/10 text-white rounded-bl-none'
        }`}
      >
        {!isUser && isFirst && (
          <Bot className="inline-block mr-2 h-5 w-5" />
        )}
        {text}
      </div>
    </div>
  );
}