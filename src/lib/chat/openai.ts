import { openai } from '../openai/config';
import { SYSTEM_PROMPTS, ERROR_MESSAGES } from './constants';
import type { ChatResponse } from './types';
import { findMatches } from '../../utils/matching';

export async function generateChatResponse(
  userInput: string,
  isProfileComplete: boolean
): Promise<ChatResponse> {
  try {
    const systemPrompt = isProfileComplete 
      ? SYSTEM_PROMPTS.MATCHING 
      : SYSTEM_PROMPTS.PROFILE_CREATION;

    const completion = await openai.chat.completions.create({
      model: "gpt-4-turbo-preview",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userInput }
      ],
      temperature: 0.7,
      max_tokens: 150
    });

    const response = completion.choices[0]?.message?.content;
    
    if (!response) {
      throw new Error('No response from OpenAI');
    }

    // If profile is complete, find matches based on user input
    const matches = isProfileComplete ? findMatches(userInput) : undefined;

    return {
      message: response,
      matches
    };
  } catch (error) {
    console.error('OpenAI error:', error);
    throw new Error(ERROR_MESSAGES.OPENAI_ERROR);
  }
}