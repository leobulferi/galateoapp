import { AuthError } from '@supabase/supabase-js';
import { supabase } from '../supabase/client';
import { getAuthErrorMessage } from './errors';
import type { SignUpData, SignInData } from './validation';

export const emailSignIn = async ({ email, password }: SignInData) => {
  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    });

    if (error) throw error;
    if (!data.user || !data.session) {
      throw new Error('No user data returned');
    }

    return data;
  } catch (error) {
    const message = getAuthErrorMessage(error);
    console.error('Sign in error:', message);
    throw new Error(message);
  }
};

export const emailSignUp = async ({ email, password, name }: SignUpData) => {
  try {
    // First create the auth user
    const { data: authData, error: authError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: name
        }
      }
    });

    if (authError) throw authError;
    if (!authData.user) throw new Error('No user data returned');

    // Then create the profile
    const { error: profileError } = await supabase
      .from('profiles')
      .upsert([
        {
          id: authData.user.id,
          full_name: name,
          email,
          profile_status: 'incomplete',
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        }
      ]);

    if (profileError) {
      console.error('Profile creation error:', profileError);
      throw profileError;
    }

    return authData;
  } catch (error) {
    const message = getAuthErrorMessage(error);
    console.error('Sign up error:', message);
    throw new Error(message);
  }
};

export const googleSignIn = async () => {
  try {
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: window.location.origin,
        queryParams: {
          access_type: 'offline',
          prompt: 'consent'
        }
      }
    });

    if (error) throw error;
    return data;
  } catch (error) {
    const message = getAuthErrorMessage(error);
    console.error('Google sign in error:', message);
    throw new Error(message);
  }
};

export const signOut = async () => {
  try {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  } catch (error) {
    const message = getAuthErrorMessage(error);
    console.error('Sign out error:', message);
    throw new Error(message);
  }
};