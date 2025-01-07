import React from 'react';
import { useChatState } from '../../hooks/useChatState';
import { ChatMessages } from './ChatMessages';
import { ChatInput } from './ChatInput';
import { MatchGrid } from '../MatchGrid';
import { CHAT_PLACEHOLDERS } from '../../lib/constants/chat';

export function ChatContainer() {
  const { messages, isTyping, error, handleUserInput } = useChatState();

  return (
    <div className="flex flex-col h-full max-w-4xl mx-auto">
      <div className="flex-1 overflow-hidden">
        <ChatMessages 
          messages={messages} 
          isTyping={isTyping} 
        />
      </div>

      {error && (
        <div className="px-4 py-2 mb-4 text-sm text-red-400 bg-red-400/10 rounded-lg">
          {error}
        </div>
      )}

      <div className="p-4">
        <ChatInput 
          onSubmit={handleUserInput}
          disabled={isTyping}
          placeholder={CHAT_PLACEHOLDERS.DEFAULT}
        />
      </div>
    </div>
  );
}