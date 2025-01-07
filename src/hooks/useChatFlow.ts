import { useState, useCallback } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useUserProfile } from './useUserProfile';
import { useProfileCreation } from './useProfileCreation';
import { useChat } from './useChat';
import { generateProfileResponse } from '../lib/chat/profileCreation';
import { INITIAL_MESSAGE } from '../lib/profile/constants';
import type { ChatMessage } from '../lib/chat/types';

export function useChatFlow() {
  const { user } = useAuth();
  const { hasProfile, isLoading } = useUserProfile();
  const profileCreation = useProfileCreation();
  const chat = useChat();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isTyping, setIsTyping] = useState(false);

  const addMessage = useCallback((text: string, isUser: boolean) => {
    const newMessage = {
      id: Math.random().toString(36).substring(7),
      text,
      isUser,
      timestamp: Date.now()
    };
    setMessages(prev => [...prev, newMessage]);
  }, []);

  const handleUserInput = useCallback(async (input: string) => {
    if (!user || isLoading) return;
    
    addMessage(input, true);
    setIsTyping(true);

    try {
      if (!hasProfile) {
        const response = await profileCreation.handleInput(input);
        if (response) {
          addMessage(response, false);
        }
        if (profileCreation.isComplete) {
          addMessage("Perfect! Your profile is complete. Now, tell me about your ideal date!", false);
        }
      } else {
        await chat.handleUserInput(input);
      }
    } catch (error) {
      console.error('Error handling input:', error);
      addMessage("Sorry, something went wrong. Please try again.", false);
    } finally {
      setIsTyping(false);
    }
  }, [user, isLoading, hasProfile, profileCreation, chat, addMessage]);

  // Initialize chat with welcome message
  useState(() => {
    if (!hasProfile) {
      addMessage(INITIAL_MESSAGE, false);
    }
  });

  return {
    messages,
    matches: chat.matches,
    isTyping,
    handleUserInput,
    isProfileComplete: hasProfile || profileCreation.isComplete
  };
}