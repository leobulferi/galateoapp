import { useState, useCallback } from 'react';
import { findMatches } from '../../../utils/matching';
import type { Profile } from '../../../data/profiles';

export interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: number;
}

export function useChatState() {
  const [isTyping, setIsTyping] = useState(false);
  const [isChatActive, setIsChatActive] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [matches, setMatches] = useState<Profile[]>([]);

  const addMessage = useCallback((text: string, isUser: boolean) => {
    const newMessage = {
      id: Math.random().toString(36).substring(7),
      text,
      isUser,
      timestamp: Date.now(),
    };
    setMessages(prev => [...prev, newMessage]);
  }, []);

  const handleUserInput = async (text: string) => {
    if (!text.trim()) return;
    
    addMessage(text, true);
    setIsTyping(true);
    setIsChatActive(true);

    // Simulate AI processing time
    await new Promise(resolve => setTimeout(resolve, 1000));

    try {
      const foundMatches = findMatches(text);
      const responseText = foundMatches.length > 0
        ? "I found some perfect matches for you! Check them out below ✨"
        : "I couldn't find exact matches for your preferences. Try adjusting your criteria!";

      addMessage(responseText, false);
      setMatches(foundMatches);
    } catch (err) {
      addMessage('Sorry, I encountered an error. Please try again.', false);
    } finally {
      setIsTyping(false);
    }
  };

  const resetChat = () => {
    setMessages([]);
    setMatches([]);
    setIsChatActive(false);
    setIsTyping(false);
  };

  return {
    isTyping,
    isChatActive,
    messages,
    matches,
    setIsChatActive,
    handleUserInput,
    resetChat,
  };
}