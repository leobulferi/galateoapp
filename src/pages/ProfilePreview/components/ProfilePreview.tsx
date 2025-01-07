import React from 'react';
import { ProfileSection } from './ProfileSection';
import type { ProfileData } from '../../../lib/profile/types';

interface ProfilePreviewProps {
  profile: ProfileData;
}

export function ProfilePreview({ profile }: ProfilePreviewProps) {
  const sections = [
    {
      title: 'Basic Information',
      fields: [
        { label: 'Name', value: profile.full_name },
        { label: 'Age', value: profile.age },
        { label: 'Gender', value: profile.gender },
        { label: 'Location', value: profile.location }
      ]
    },
    {
      title: 'Appearance',
      fields: [
        { label: 'Height', value: profile.height ? `${profile.height} cm` : '-' },
        { label: 'Body Type', value: profile.body_type || '-' },
        { label: 'Ethnicity', value: profile.ethnicity || '-' }
      ]
    },
    {
      title: 'Lifestyle',
      fields: [
        { label: 'Drinking', value: profile.drinking || '-' },
        { label: 'Smoking', value: profile.smoking || '-' },
        { label: 'Diet', value: profile.diet || '-' },
        { label: 'Religion', value: profile.religion || '-' },
        { label: 'Languages', value: profile.languages?.join(', ') || '-' }
      ]
    },
    {
      title: 'Education & Work',
      fields: [
        { label: 'Education', value: profile.education || '-' },
        { label: 'Occupation', value: profile.occupation || '-' },
        { label: 'Income', value: profile.income || '-' }
      ]
    },
    {
      title: 'Personality',
      fields: [
        { label: 'Personality Type', value: profile.personality_type || '-' },
        { label: 'Interests', value: profile.interests?.join(', ') || '-' },
        { label: 'Bio', value: profile.bio || '-' }
      ]
    },
    {
      title: 'Preferences',
      fields: [
        { label: 'Looking For', value: profile.looking_for || '-' },
        { 
          label: 'Age Preferences', 
          value: `${profile.age_preferences.min} - ${profile.age_preferences.max} years` 
        },
        { label: 'Maximum Distance', value: `${profile.max_distance || '-'} km` },
        { label: 'Deal Breakers', value: profile.deal_breakers?.join(', ') || '-' }
      ]
    }
  ];

  return (
    <div className="space-y-6">
      {sections.map((section) => (
        <ProfileSection 
          key={section.title} 
          title={section.title} 
          fields={section.fields} 
        />
      ))}
    </div>
  );
}