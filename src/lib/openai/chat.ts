import { openai } from './config';
import { handleOpenAIError } from './errors';
import type { ChatMessage, ChatCompletion } from './types';

const SYSTEM_PROMPT = `You are a helpful dating assistant. Help users find their perfect match by understanding their preferences and suggesting compatible profiles. Keep responses natural and engaging.`;

export async function generateChatResponse(userInput: string): Promise<ChatCompletion> {
  try {
    const messages: ChatMessage[] = [
      { role: 'system', content: SYSTEM_PROMPT },
      { role: 'user', content: userInput }
    ];

    const completion = await openai.chat.completions.create({
      model: "gpt-4-turbo-preview",
      messages,
      temperature: 0.7,
      max_tokens: 150
    });

    const response = completion.choices[0]?.message?.content;
    
    if (!response) {
      throw new Error('No response from OpenAI');
    }

    return {
      message: response
    };
  } catch (error) {
    throw handleOpenAIError(error);
  }
}