import { create } from 'zustand';
import { profileSteps, type ProfileStep } from './steps';

interface ProfileState {
  step: ProfileStep | 'complete';
  data: {
    name?: string;
    age?: number;
    location?: string;
    interests?: string[];
  };
  setStep: (step: ProfileStep | 'complete') => void;
  updateData: (data: Partial<ProfileState['data']>) => void;
  reset: () => void;
}

export const useProfileState = create<ProfileState>((set) => ({
  step: 'name',
  data: {},
  setStep: (step) => set({ step }),
  updateData: (data) => set((state) => ({ 
    data: { ...state.data, ...data } 
  })),
  reset: () => set({ step: 'name', data: {} })
}));