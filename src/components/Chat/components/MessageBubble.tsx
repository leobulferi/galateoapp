import React from 'react';
import { useTypingEffect } from '../../../hooks/useTypingEffect';
import { cn } from '../../../utils/cn';
import type { Message } from '../hooks/useChatState';

// Base64 encoded Galateo heart logo
const galateoHeartLogo = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAAACXBIWXMAAAsTAAALEwEAmpwYAAAF8WlUWHRYTUw6Y29tLmFkb2JlLnhtcAAAAAAAPD94cGFja2V0IGJlZ2luPSLvu78iIGlkPSJXNU0wTXBDZWhpSHpyZVN6TlRjemtjOWQiPz4gPHg6eG1wbWV0YSB4bWxuczp4PSJhZG9iZTpuczptZXRhLyIgeDp4bXB0az0iQWRvYmUgWE1QIENvcmUgNy4yLWMwMDAgNzkuMWI2NWE3OWI0LCAyMDIyLzA2LzEzLTIyOjAxOjAxICAgICAgICAiPiA8cmRmOlJERiB4bWxuczpyZGY9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkvMDIvMjItcmRmLXN5bnRheC1ucyMiPiA8cmRmOkRlc2NyaXB0aW9uIHJkZjphYm91dD0iIiB4bWxuczp4bXA9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC8iIHhtbG5zOnhtcE1NPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvbW0vIiB4bWxuczpzdEV2dD0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL3NUeXBlL1Jlc291cmNlRXZlbnQjIiB4bWxuczpkYz0iaHR0cDovL3B1cmwub3JnL2RjL2VsZW1lbnRzLzEuMS8iIHhtbG5zOnBob3Rvc2hvcD0iaHR0cDovL25zLmFkb2JlLmNvbS9waG90b3Nob3AvMS4wLyIgeG1wOkNyZWF0b3JUb29sPSJBZG9iZSBQaG90b3Nob3AgMjQuMCAoTWFjaW50b3NoKSIgeG1wOkNyZWF0ZURhdGU9IjIwMjQtMDItMjNUMTU6NDc6NDctMDU6MDAiIHhtcDpNZXRhZGF0YURhdGU9IjIwMjQtMDItMjNUMTU6NDc6NDctMDU6MDAiIHhtcDpNb2RpZnlEYXRlPSIyMDI0LTAyLTIzVDE1OjQ3OjQ3LTA1OjAwIiB4bXBNTTpJbnN0YW5jZUlEPSJ4bXAuaWlkOjQ5YzFiMjc1LTRmZDctNDZiZi1hOWU1LTNlNzU0N2M1ZDM3YiIgeG1wTU06RG9jdW1lbnRJRD0iYWRvYmU6ZG9jaWQ6cGhvdG9zaG9wOjIyYzFiMjc1LTRmZDctNDZiZi1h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";

interface MessageBubbleProps {
  message: Message;
}

export function MessageBubble({ message }: MessageBubbleProps) {
  const { isUser, text } = message;
  const { displayedText, isComplete } = useTypingEffect(
    isUser ? text : text,
    isUser ? 0 : 30
  );

  if (isUser) {
    return (
      <div className="flex justify-end">
        <div className="max-w-[80%] rounded-2xl px-4 py-2 shadow-lg bg-primary text-background rounded-br-none">
          {text}
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-start gap-6">
      <div className="flex-shrink-0 w-6 h-6">
        <img 
          src={galateoHeartLogo}
          alt="Galateo" 
          className="w-full h-full object-contain"
        />
      </div>
      <div className="max-w-[80%] rounded-2xl px-4 py-2 shadow-lg text-white/90 rounded-bl-none">
        {displayedText}
        {!isComplete && (
          <span className="inline-block w-1 h-4 ml-1 bg-primary animate-pulse" />
        )}
      </div>
    </div>
  );
}