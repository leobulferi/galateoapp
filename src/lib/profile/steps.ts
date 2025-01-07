import { z } from 'zod';

export const profileSteps = {
  name: {
    question: "What's your name?",
    validation: z.string().min(2, 'Name must be at least 2 characters'),
    aiPrompt: "You're helping create a dating profile. Ask for the user's name in a friendly way."
  },
  age: {
    question: "How old are you?",
    validation: z.number().min(18, 'You must be at least 18').max(100, 'Please enter a valid age'),
    aiPrompt: "Ask for the user's age. Remind them the minimum age is 18."
  },
  location: {
    question: "Where are you located?",
    validation: z.string().min(2, 'Please enter a valid location'),
    aiPrompt: "Ask where the user is located. Suggest they enter their city."
  },
  interests: {
    question: "What are your interests or hobbies?",
    validation: z.array(z.string()).min(1, 'Please enter at least one interest'),
    aiPrompt: "Ask about their interests and hobbies. Suggest they can list multiple."
  }
} as const;

export type ProfileStep = keyof typeof profileSteps;