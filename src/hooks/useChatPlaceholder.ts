import { useState } from 'react';
import { CHAT_PLACEHOLDERS } from '../lib/constants/chat';

export function useChatPlaceholder() {
  const [isLoading, setIsLoading] = useState(false);

  return {
    placeholder: isLoading ? CHAT_PLACEHOLDERS.LOADING : CHAT_PLACEHOLDERS.DEFAULT,
    isLoading,
    setIsLoading
  };
}