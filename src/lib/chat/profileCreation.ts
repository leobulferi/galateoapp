import { OpenAI } from 'openai';
import { INITIAL_MESSAGE } from '../profile/constants';
import type { ProfileStep } from '../profile/types';

const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY,
  dangerouslyAllowBrowser: true
});

export async function generateProfileResponse(step: ProfileStep, input: string): Promise<string> {
  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-4-turbo-preview",
      messages: [
        {
          role: "system",
          content: "You are a friendly dating app assistant helping users create their profile. Keep responses natural and encouraging."
        },
        {
          role: "user",
          content: `Step: ${step}, User input: ${input}`
        }
      ],
      temperature: 0.7,
      max_tokens: 150
    });

    return completion.choices[0].message.content || INITIAL_MESSAGE;
  } catch (error) {
    console.error('Error generating profile response:', error);
    return "I'm having trouble processing that. Could you try again?";
  }
}