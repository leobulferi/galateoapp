import React, { useRef, useEffect } from 'react';
import { MessageBubble } from './MessageBubble';
import { TypingIndicator } from './TypingIndicator';
import { ChatInput } from '../ChatInput';
import { MatchGrid } from '../../MatchGrid';
import { ChatLayout } from '../layout/ChatLayout';
import { ChatContent } from '../layout/ChatContent';
import { ChatInputWrapper } from '../layout/ChatInputWrapper';
import { cn } from '../../../utils/cn';
import type { Message } from '../hooks/useChatState';
import type { Profile } from '../../../data/profiles';

interface ChatContainerProps {
  messages: Message[];
  matches: Profile[];
  isTyping: boolean;
  onSubmit: (text: string) => void;
  className?: string;
}

export function ChatContainer({ messages, matches, isTyping, onSubmit, className }: ChatContainerProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  return (
    <ChatLayout className={className}>
      <ChatContent>
        {messages.map((message) => (
          <MessageBubble key={message.id} message={message} />
        ))}
        {matches.length > 0 && (
          <div className="py-4">
            <MatchGrid matches={matches} />
          </div>
        )}
        {isTyping && <TypingIndicator />}
        <div ref={messagesEndRef} />
      </ChatContent>

      <ChatInputWrapper>
        <ChatInput onSubmit={onSubmit} />
      </ChatInputWrapper>
    </ChatLayout>
  );
}