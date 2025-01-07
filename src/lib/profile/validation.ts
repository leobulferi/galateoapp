import { z } from 'zod';

export const profileSchema = z.object({
  // Basic Info
  full_name: z.string().min(2, 'Name must be at least 2 characters'),
  age: z.number().min(18, 'Must be at least 18 years old').max(100, 'Invalid age'),
  gender: z.enum(['man', 'woman', 'non-binary']),
  location: z.string().min(2, 'Location must be at least 2 characters'),
  
  // Appearance
  height: z.number().min(150).max(220).optional(),
  body_type: z.string().optional(),
  ethnicity: z.string().optional(),
  
  // Lifestyle
  drinking: z.enum(['never', 'socially', 'regularly']).optional(),
  smoking: z.enum(['never', 'socially', 'regularly']).optional(),
  diet: z.string().optional(),
  religion: z.string().optional(),
  languages: z.array(z.string()).optional(),
  
  // Education & Work
  education: z.string().optional(),
  occupation: z.string().optional(),
  income: z.string().optional(),
  
  // Personality
  personality_type: z.string().optional(),
  interests: z.array(z.string()).min(1, 'At least one interest is required'),
  bio: z.string().optional(),
  
  // Preferences
  looking_for: z.enum(['relationship', 'casual', 'friendship', 'marriage']).optional(),
  age_preferences: z.object({
    min: z.number().min(18),
    max: z.number().max(100)
  }),
  max_distance: z.number().min(5).max(100).optional(),
  deal_breakers: z.array(z.string()).optional()
});

export type ProfileData = z.infer<typeof profileSchema>;

export function validateProfileData(data: unknown): ProfileData {
  return profileSchema.parse(data);
}