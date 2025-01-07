import { ProfileQuestion } from './types';

export const profileQuestions: Record<Exclude<ProfileCreationState['step'], 'initial' | 'complete'>, ProfileQuestion> = {
  name: {
    text: "What's your name?",
    key: 'name',
    validate: (value) => {
      if (!value || value.length < 2) return 'Name must be at least 2 characters';
      return undefined;
    }
  },
  age: {
    text: 'How old are you?',
    key: 'age',
    validate: (value) => {
      const age = Number(value);
      if (isNaN(age) || age < 18 || age > 100) return 'Please enter a valid age (18-100)';
      return undefined;
    }
  },
  location: {
    text: 'Where are you located?',
    key: 'location',
    validate: (value) => {
      if (!value || value.length < 2) return 'Please enter a valid location';
      return undefined;
    }
  },
  interests: {
    text: 'What are your interests or hobbies? (separate with commas)',
    key: 'interests',
    validate: (value) => {
      if (!value || !Array.isArray(value) || value.length === 0) {
        return 'Please enter at least one interest';
      }
      return undefined;
    }
  },
  preferences: {
    text: 'What kind of people are you looking to meet?',
    key: 'preferences'
  },
  availability: {
    text: 'When are you usually free for a date?',
    key: 'availability'
  }
};