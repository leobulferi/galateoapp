export interface ProfileData {
  // Basic Info
  name: string;
  age: string;
  location: string;
  gender: 'man' | 'woman' | 'non-binary';
  
  // Appearance
  height: number;
  bodyType: string;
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
  personalityType: string;
  interests: string[];
  bio: string;
  
  // Preferences
  lookingFor: 'relationship' | 'casual' | 'friendship' | 'marriage';
  ageRange: { min: number; max: number };
  maxDistance: number;
  dealBreakers: string[];
}

export type ProfileStep = 
  | 'basic'
  | 'appearance'
  | 'lifestyle'
  | 'education'
  | 'personality'
  | 'preferences';