import { useState, useCallback } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useUserProfile } from './useUserProfile';
import { generateChatResponse } from '../lib/chat/openai';
import { INITIAL_MESSAGES } from '../lib/chat/constants';
import type { ChatMessage, ChatState } from '../lib/chat/types';

export function useChatState() {
  const { user } = useAuth();
  const { hasProfile } = useUserProfile();
  const [state, setState] = useState<ChatState>({
    messages: [
      {
        id: '0',
        text: hasProfile ? INITIAL_MESSAGES.RETURNING_USER : INITIAL_MESSAGES.NEW_USER,
        isUser: false,
        timestamp: Date.now()
      }
    ],
    isTyping: false,
    error: null
  });

  const addMessage = useCallback((text: string, isUser: boolean) => {
    const newMessage: ChatMessage = {
      id: Math.random().toString(36).substring(7),
      text,
      isUser,
      timestamp: Date.now()
    };

    setState(prev => ({
      ...prev,
      messages: [...prev.messages, newMessage]
    }));
  }, []);

  const handleUserInput = useCallback(async (text: string) => {
    if (!user) return;

    setState(prev => ({ ...prev, isTyping: true, error: null }));
    addMessage(text, true);

    try {
      const response = await generateChatResponse(text, Boolean(hasProfile));
      addMessage(response.message, false);
    } catch (error) {
      setState(prev => ({
        ...prev,
        error: error instanceof Error ? error.message : 'An error occurred'
      }));
    } finally {
      setState(prev => ({ ...prev, isTyping: false }));
    }
  }, [user, hasProfile, addMessage]);

  return {
    ...state,
    handleUserInput
  };
}