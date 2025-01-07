import { useCallback } from 'react';
import { generateChatResponse } from '../lib/chat/openai';
import { createMessage } from '../lib/chat/messages';
import { handleChatError } from '../lib/chat/errors';
import type { ChatMessage } from '../lib/chat/types';

export function useChatActions() {
  const addMessage = useCallback((messages: ChatMessage[], text: string, isUser: boolean) => {
    const newMessage = createMessage(text, isUser);
    return [...messages, newMessage];
  }, []);

  const processUserInput = useCallback(async (
    text: string,
    isProfileComplete: boolean,
    messages: ChatMessage[]
  ) => {
    try {
      const response = await generateChatResponse(text, isProfileComplete);
      return {
        messages: addMessage(messages, response.message, false),
        matches: response.matches,
        error: null
      };
    } catch (error) {
      return {
        messages,
        matches: [],
        error: handleChatError(error)
      };
    }
  }, [addMessage]);

  return {
    addMessage,
    processUserInput
  };
}