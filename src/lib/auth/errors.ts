import { AuthError } from '@supabase/supabase-js';

export const getAuthErrorMessage = (error: AuthError | any): string => {
  // Log the full error for debugging
  console.debug('Auth error details:', error);

  if (error?.message) {
    switch (error.message) {
      case 'Invalid login credentials':
        return 'Invalid email or password. Please try again.';
      case 'User already registered':
        return 'This email is already registered. Please sign in instead.';
      case 'Invalid email':
        return 'Please enter a valid email address.';
      case 'Email already registered':
        return 'This email is already registered. Please sign in instead.';
      case 'No user data returned':
        return 'Unable to complete authentication. Please try again.';
      case 'Email not confirmed':
        return 'Please verify your email address before signing in.';
      case 'Password is too short':
        return 'Password must be at least 6 characters long.';
      case 'Email link is invalid or has expired':
        return 'The authentication link is invalid or has expired. Please request a new one.';
      default:
        // If we get an error we haven't explicitly handled, log it
        console.error('Unhandled auth error:', error.message);
        return 'An unexpected error occurred. Please try again.';
    }
  }
  return 'An error occurred. Please try again.';
};