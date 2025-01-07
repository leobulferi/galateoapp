import type { ChatMessage } from './types';

export function createMessage(text: string, isUser: boolean): ChatMessage {
  return {
    id: Math.random().toString(36).substring(7),
    text,
    isUser,
    timestamp: Date.now()
  };
}

export function formatChatHistory(messages: ChatMessage[]): string {
  return messages
    .map(msg => `${msg.isUser ? 'User' : 'Assistant'}: ${msg.text}`)
    .join('\n');
}