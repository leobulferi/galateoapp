import { openai } from '../openai/config';
import type { ProfileData } from './validation';

export async function generateProfileTags(profile: ProfileData) {
  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-4-turbo-preview",
      messages: [
        {
          role: "system",
          content: "Generate relevant tags for a dating profile. Focus on interests, personality traits, and lifestyle factors."
        },
        {
          role: "user",
          content: `Generate tags for this profile: ${JSON.stringify(profile)}`
        }
      ],
      temperature: 0.7,
      max_tokens: 100
    });

    const tags = completion.choices[0]?.message?.content
      ?.split(',')
      .map(tag => tag.trim())
      .filter(Boolean) || [];

    return tags;
  } catch (error) {
    console.error('Error generating profile tags:', error);
    return [];
  }
}

export async function suggestProfileImprovements(profile: ProfileData) {
  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-4-turbo-preview",
      messages: [
        {
          role: "system",
          content: "Suggest improvements for a dating profile. Be constructive and specific."
        },
        {
          role: "user",
          content: `Suggest improvements for this profile: ${JSON.stringify(profile)}`
        }
      ],
      temperature: 0.7,
      max_tokens: 200
    });

    return completion.choices[0]?.message?.content || '';
  } catch (error) {
    console.error('Error generating profile suggestions:', error);
    return '';
  }
}