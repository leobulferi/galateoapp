import { supabase } from '../supabase/client';
import { validateProfileData, type ProfileData } from './validation';

export async function saveProfile(userId: string, data: ProfileData) {
  try {
    // Validate data before saving
    const validatedData = validateProfileData(data);

    // Transform age_range to age_preferences for database compatibility
    const { ageRange, ...rest } = validatedData;
    const transformedData = {
      ...rest,
      age_preferences: {
        min: ageRange.min,
        max: ageRange.max
      },
      updated_at: new Date().toISOString()
    };

    const { error } = await supabase
      .from('profiles')
      .upsert({
        id: userId,
        ...transformedData
      });

    if (error) throw error;
    return { success: true };
  } catch (error) {
    console.error('Error saving profile:', error);
    throw new Error('Failed to save profile');
  }
}

export async function getProfile(userId: string) {
  try {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .maybeSingle();

    if (error) throw error;
    return data;
  } catch (error) {
    console.error('Error fetching profile:', error);
    throw new Error('Failed to fetch profile');
  }
}