import { OpenAIError } from '../openai/errors';

export class ChatError extends Error {
  constructor(message: string, public code?: string) {
    super(message);
    this.name = 'ChatError';
  }
}

export function handleChatError(error: unknown): string {
  console.error('Chat error:', error);

  if (error instanceof OpenAIError) {
    return 'I had trouble understanding that. Could you try rephrasing?';
  }

  return 'Something went wrong. Please try again.';
}