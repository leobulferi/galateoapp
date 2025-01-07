import { useState, useCallback } from 'react';
import { findMatches } from '../utils/matching';
import type { ChatMessage } from '../lib/chat/types';

export function useChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [matches, setMatches] = useState([]);
  const [isTyping, setIsTyping] = useState(false);

  const addMessage = useCallback((text: string, isUser: boolean) => {
    const newMessage = {
      id: Math.random().toString(36).substring(7),
      text,
      isUser,
      timestamp: Date.now(),
    };
    setMessages(prev => [...prev, newMessage]);
  }, []);

  const handleUserInput = useCallback(async (text: string) => {
    if (!text.trim()) return;
    
    addMessage(text, true);
    setIsTyping(true);

    try {
      // Find matches based on user input
      const foundMatches = findMatches(text);
      
      // Add AI response
      const response = foundMatches.length > 0
        ? "I found some perfect matches for you! Check them out below ✨"
        : "I couldn't find exact matches for your preferences. Try adjusting your criteria!";

      setTimeout(() => {
        addMessage(response, false);
        setMatches(foundMatches);
        setIsTyping(false);
      }, 1000);
    } catch (error) {
      console.error('Error processing chat:', error);
      addMessage('Sorry, something went wrong. Please try again.', false);
      setIsTyping(false);
    }
  }, [addMessage]);

  return {
    messages,
    matches,
    isTyping,
    handleUserInput
  };
}