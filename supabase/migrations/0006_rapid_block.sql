/*
  # Fix Profile Schema

  1. Schema Updates
    - Add missing columns
    - Fix column types
    - Update constraints
    - Add proper indexes

  2. Data Migration
    - Ensure existing data remains valid
    - Add default values where needed
*/

-- Drop existing constraints that might conflict
ALTER TABLE profiles
  DROP CONSTRAINT IF EXISTS age_check,
  DROP CONSTRAINT IF EXISTS height_check,
  DROP CONSTRAINT IF EXISTS max_distance_check;

-- Update existing columns
ALTER TABLE profiles
  ALTER COLUMN age TYPE integer USING (age::integer),
  ALTER COLUMN age SET DEFAULT NULL;

-- Add or modify constraints
ALTER TABLE profiles
  ADD CONSTRAINT age_range_check CHECK (age >= 18 AND age <= 100),
  ADD CONSTRAINT height_range_check CHECK (height >= 150 AND height <= 220),
  ADD CONSTRAINT max_distance_range_check CHECK (max_distance >= 5 AND max_distance <= 100);

-- Update age_preferences column
ALTER TABLE profiles
  DROP COLUMN IF EXISTS age_preferences,
  ADD COLUMN age_preferences jsonb DEFAULT '{"min": 18, "max": 35}'::jsonb,
  ADD CONSTRAINT age_preferences_check CHECK (
    (age_preferences->>'min')::integer >= 18 
    AND (age_preferences->>'max')::integer <= 100
    AND (age_preferences->>'min')::integer <= (age_preferences->>'max')::integer
  );

-- Create or replace the profile completion check function
CREATE OR REPLACE FUNCTION check_profile_completion()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.full_name IS NOT NULL 
    AND NEW.age IS NOT NULL 
    AND NEW.location IS NOT NULL 
    AND NEW.gender IS NOT NULL
    AND NEW.interests IS NOT NULL 
    AND array_length(NEW.interests, 1) > 0 THEN
    NEW.profile_status = 'complete';
  ELSE
    NEW.profile_status = 'incomplete';
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Ensure the trigger exists
DROP TRIGGER IF EXISTS check_profile_completion_trigger ON profiles;
CREATE TRIGGER check_profile_completion_trigger
  BEFORE INSERT OR UPDATE ON profiles
  FOR EACH ROW
  EXECUTE FUNCTION check_profile_completion();