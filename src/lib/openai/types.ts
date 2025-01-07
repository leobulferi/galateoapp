export interface ChatMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

export interface ChatCompletion {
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

export interface ChatError {
  message: string;
  code?: string;
}