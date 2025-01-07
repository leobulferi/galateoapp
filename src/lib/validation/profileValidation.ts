import { z } from 'zod';

// Validation schemas for each field type
export const nameSchema = z.string()
  .min(2, 'Name must be at least 2 characters')
  .regex(/^[a-zA-Z\s]*$/, 'Name can only contain letters and spaces');

export const ageSchema = z.number()
  .min(18, 'Must be at least 18 years old')
  .max(99, 'Must be under 100 years old');

export const genderSchema = z.enum(['man', 'woman', 'non-binary'], {
  required_error: 'Please select your gender'
});

export const locationSchema = z.string()
  .min(2, 'Location must be at least 2 characters')
  .regex(/^[a-zA-Z\s,]*$/, 'Location can only contain letters, spaces, and commas');

export const interestsSchema = z.array(z.string())
  .min(1, 'Please select at least one interest');

export const relationshipIntentionSchema = z.enum(
  ['relationship', 'casual', 'friendship', 'marriage'],
  { required_error: 'Please select your relationship intention' }
);

export const ageRangeSchema = z.object({
  min: z.number().min(18, 'Minimum age must be at least 18'),
  max: z.number().max(99, 'Maximum age must be under 100')
}).refine(data => data.min <= data.max, {
  message: 'Minimum age must be less than maximum age',
  path: ['min']
});

// Helper function to validate a single field
export function validateField(
  fieldName: string,
  value: any
): { isValid: boolean; error?: string } {
  try {
    switch (fieldName) {
      case 'full_name':
        nameSchema.parse(value);
        break;
      case 'age':
        ageSchema.parse(value);
        break;
      case 'gender':
        genderSchema.parse(value);
        break;
      case 'location':
        locationSchema.parse(value);
        break;
      case 'interests':
        interestsSchema.parse(value);
        break;
      case 'looking_for':
        relationshipIntentionSchema.parse(value);
        break;
      case 'age_preferences':
        ageRangeSchema.parse(value);
        break;
    }
    return { isValid: true };
  } catch (error) {
    if (error instanceof z.ZodError) {
      return { isValid: false, error: error.errors[0].message };
    }
    return { isValid: false, error: 'Invalid value' };
  }
}