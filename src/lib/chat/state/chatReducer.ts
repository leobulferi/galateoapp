import type { ChatMessage, ChatState, ChatAction } from '../types';

export function chatReducer(state: ChatState, action: ChatAction): ChatState {
  switch (action.type) {
    case 'ADD_MESSAGE':
      return {
        ...state,
        messages: [...state.messages, action.message],
        error: null
      };
      
    case 'SET_TYPING':
      return {
        ...state,
        isTyping: action.isTyping
      };
      
    case 'SET_ERROR':
      return {
        ...state,
        error: action.error,
        isTyping: false
      };
      
    case 'SET_MATCHES':
      return {
        ...state,
        matches: action.matches
      };
      
    case 'RESET':
      return {
        messages: [],
        isTyping: false,
        error: null,
        matches: []
      };
      
    default:
      return state;
  }
}