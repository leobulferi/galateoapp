export interface ProfileSection {
  id: string;
  title: string;
  description: string;
  fields: ProfileField[];
}

export interface ProfileField {
  name: string;
  label: string;
  type: 'text' | 'number' | 'select' | 'multiselect' | 'radio' | 'range';
  placeholder?: string;
  options?: { value: string; label: string }[];
  validation?: {
    required?: boolean;
    min?: number;
    max?: number;
    minLength?: number;
    maxLength?: number;
  };
}

export interface ProfileFormData {
  // Basic Info
  full_name: string;
  age: number;
  gender: 'man' | 'woman' | 'non-binary';
  location: string;
  
  // Appearance
  height: number;
  body_type: string;
  ethnicity: string;
  
  // Lifestyle
  drinking: 'never' | 'socially' | 'regularly';
  smoking: 'never' | 'socially' | 'regularly';
  diet: string;
  religion: string;
  languages: string[];
  
  // Education & Work
  education: string;
  occupation: string;
  income: string;
  
  // Personality
  personality_type: string;
  interests: string[];
  bio: string;
  
  // Preferences
  looking_for: 'relationship' | 'casual' | 'friendship' | 'marriage';
  age_preferences: { min: number; max: number };
  max_distance: number;
  deal_breakers: string[];
}