export interface ChatMessage {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: number;
}

export interface ChatState {
  messages: ChatMessage[];
  isTyping: boolean;
  error: string | null;
  matches: any[];
}

export type ChatAction =
  | { type: 'ADD_MESSAGE'; message: ChatMessage }
  | { type: 'SET_TYPING'; isTyping: boolean }
  | { type: 'SET_ERROR'; error: string | null }
  | { type: 'SET_MATCHES'; matches: any[] }
  | { type: 'RESET' };

export interface ChatResponse {
  message: string;
  matches?: Array<{
    id: number;
    name: string;
    age: number;
    location: string;
    interests: string[];
    description: string;
  }>;
}