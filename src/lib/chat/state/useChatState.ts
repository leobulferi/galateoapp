import { useReducer, useCallback } from 'react';
import { chatReducer } from './chatReducer';
import { createMessage } from '../messages';
import { INITIAL_MESSAGES } from '../constants';
import type { ChatMessage, ChatState } from '../types';

const initialState: ChatState = {
  messages: [{
    ...createMessage(INITIAL_MESSAGES.NEW_USER, false),
    id: '0'
  }],
  isTyping: false,
  error: null,
  matches: []
};

export function useChatState() {
  const [state, dispatch] = useReducer(chatReducer, initialState);

  const addMessage = useCallback((text: string, isUser: boolean) => {
    dispatch({
      type: 'ADD_MESSAGE',
      message: createMessage(text, isUser)
    });
  }, []);

  const setTyping = useCallback((isTyping: boolean) => {
    dispatch({ type: 'SET_TYPING', isTyping });
  }, []);

  const setError = useCallback((error: string | null) => {
    dispatch({ type: 'SET_ERROR', error });
  }, []);

  const setMatches = useCallback((matches: any[]) => {
    dispatch({ type: 'SET_MATCHES', matches });
  }, []);

  const reset = useCallback(() => {
    dispatch({ type: 'RESET' });
  }, []);

  return {
    ...state,
    addMessage,
    setTyping,
    setError,
    setMatches,
    reset
  };
}