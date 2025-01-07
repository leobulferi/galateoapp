import { ProfileSection } from './types';
import { PROFILE_OPTIONS, FREQUENCY_OPTIONS, RELATIONSHIP_GOALS } from './constants';

export const profileSections: ProfileSection[] = [
  {
    id: 'basic',
    title: 'Basic Information',
    description: 'Tell us about yourself',
    fields: [
      {
        name: 'full_name',
        label: 'Full Name',
        type: 'text',
        placeholder: 'Enter your full name',
        validation: { required: true, minLength: 2 }
      },
      {
        name: 'age',
        label: 'Age',
        type: 'number',
        validation: { required: true, min: 18, max: 100 }
      },
      {
        name: 'gender',
        label: 'Gender',
        type: 'select',
        options: [
          { value: 'man', label: 'Man' },
          { value: 'woman', label: 'Woman' },
          { value: 'non-binary', label: 'Non-binary' }
        ],
        validation: { required: true }
      },
      {
        name: 'location',
        label: 'Location',
        type: 'text',
        placeholder: 'Enter your city',
        validation: { required: true }
      }
    ]
  },
  {
    id: 'appearance',
    title: 'Appearance',
    description: 'Help others get to know you better',
    fields: [
      {
        name: 'height',
        label: 'Height (cm)',
        type: 'range',
        validation: { min: 150, max: 220 }
      },
      {
        name: 'body_type',
        label: 'Body Type',
        type: 'select',
        options: PROFILE_OPTIONS.bodyTypes.map(type => ({
          value: type.toLowerCase(),
          label: type
        }))
      },
      {
        name: 'ethnicity',
        label: 'Ethnicity',
        type: 'select',
        options: PROFILE_OPTIONS.ethnicities.map(ethnicity => ({
          value: ethnicity.toLowerCase(),
          label: ethnicity
        }))
      }
    ]
  },
  // Add other sections similarly...
];