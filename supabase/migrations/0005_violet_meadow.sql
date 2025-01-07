/*
  # Profile Fields Update

  1. New Columns
    - Add all necessary profile fields
    - Add appropriate constraints and validations
    - Set default values where needed

  2. Indexes
    - Add B-tree indexes for common search fields
    - Add trigram index for location search
    - Add indexes for age-based queries

  3. Constraints
    - Add check constraints for validation
    - Ensure data integrity
*/

-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS pg_trgm;

-- Add new columns to profiles table
ALTER TABLE profiles
  -- Basic Info
  ADD COLUMN IF NOT EXISTS gender text CHECK (gender IN ('man', 'woman', 'non-binary')),
  
  -- Appearance
  ADD COLUMN IF NOT EXISTS height integer CHECK (height >= 150 AND height <= 220),
  ADD COLUMN IF NOT EXISTS body_type text,
  ADD COLUMN IF NOT EXISTS ethnicity text,
  
  -- Lifestyle
  ADD COLUMN IF NOT EXISTS drinking text CHECK (drinking IN ('never', 'socially', 'regularly')),
  ADD COLUMN IF NOT EXISTS smoking text CHECK (smoking IN ('never', 'socially', 'regularly')),
  ADD COLUMN IF NOT EXISTS diet text,
  ADD COLUMN IF NOT EXISTS religion text,
  ADD COLUMN IF NOT EXISTS languages text[],
  
  -- Education & Work
  ADD COLUMN IF NOT EXISTS education text,
  ADD COLUMN IF NOT EXISTS occupation text,
  ADD COLUMN IF NOT EXISTS income text,
  
  -- Personality
  ADD COLUMN IF NOT EXISTS personality_type text,
  ADD COLUMN IF NOT EXISTS interests text[],
  
  -- Preferences
  ADD COLUMN IF NOT EXISTS looking_for text CHECK (looking_for IN ('relationship', 'casual', 'friendship', 'marriage')),
  ADD COLUMN IF NOT EXISTS age_preferences jsonb DEFAULT '{"min": 18, "max": 35}'::jsonb,
  ADD COLUMN IF NOT EXISTS max_distance integer DEFAULT 25,
  ADD COLUMN IF NOT EXISTS deal_breakers text[];

-- Add check constraints
ALTER TABLE profiles
  ADD CONSTRAINT age_check CHECK (CAST(age as integer) >= 18),
  ADD CONSTRAINT height_check CHECK (height >= 150 AND height <= 220),
  ADD CONSTRAINT max_distance_check CHECK (max_distance >= 5 AND max_distance <= 100);

-- Create indexes for common queries
CREATE INDEX IF NOT EXISTS profiles_age_idx ON profiles (age);
CREATE INDEX IF NOT EXISTS profiles_gender_idx ON profiles (gender);
CREATE INDEX IF NOT EXISTS profiles_looking_for_idx ON profiles (looking_for);

-- Create trigram index for location search
CREATE INDEX IF NOT EXISTS profiles_location_trgm_idx ON profiles USING gin (location gin_trgm_ops);

-- Create index for array fields
CREATE INDEX IF NOT EXISTS profiles_interests_idx ON profiles USING gin (interests);
CREATE INDEX IF NOT EXISTS profiles_languages_idx ON profiles USING gin (languages);
CREATE INDEX IF NOT EXISTS profiles_deal_breakers_idx ON profiles USING gin (deal_breakers);

-- Create index for jsonb field
CREATE INDEX IF NOT EXISTS profiles_age_preferences_idx ON profiles USING gin (age_preferences);