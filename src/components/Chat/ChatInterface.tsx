import React from 'react';
import { MessageList } from './MessageList';
import { ChatInput } from './ChatInput';
import { MatchGrid } from '../MatchGrid';
import { useChatState } from '../../hooks/useChatState';
import { cn } from '../../utils/cn';

export function ChatInterface() {
  const { messages, matches, isTyping, error, handleUserInput } = useChatState();

  return (
    <div className="flex flex-col h-[calc(100vh-4rem)]">
      <div className="flex-1 overflow-hidden">
        <MessageList 
          messages={messages} 
          isTyping={isTyping} 
        />
      </div>

      {error && (
        <div className="px-4 py-2 mx-4 mb-4 text-sm text-red-400/90 bg-red-500/10 rounded-lg">
          {error}
        </div>
      )}

      {matches && matches.length > 0 && (
        <div className="px-4 mb-4">
          <MatchGrid matches={matches} />
        </div>
      )}

      <div className="p-4 bg-background/80 backdrop-blur-sm border-t border-white/10">
        <ChatInput 
          onSubmit={handleUserInput}
          disabled={isTyping}
          className="max-w-2xl mx-auto"
        />
      </div>
    </div>
  );
}