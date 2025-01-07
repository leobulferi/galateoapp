import { supabase } from '../supabase/client';
import type { ProfileData } from './types';

export async function createProfile(userId: string, profileData: ProfileData) {
  console.log('Creating profile for user:', userId, profileData);

  try {
    const { error } = await supabase
      .from('profiles')
      .upsert({
        id: userId,
        full_name: profileData.name,
        age: parseInt(profileData.age, 10),
        location: profileData.location,
        interests: profileData.interests.split(',').map(i => i.trim()).filter(Boolean),
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      });

    if (error) {
      console.error('Profile creation error:', error);
      throw error;
    }

    console.log('Profile created successfully');
  } catch (error) {
    console.error('Profile creation error:', error);
    throw error;
  }
}