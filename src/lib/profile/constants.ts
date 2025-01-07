export const PROFILE_OPTIONS = {
  bodyTypes: [
    'Athletic',
    'Average',
    'Slim',
    'Curvy',
    'Muscular',
    'Plus-sized'
  ],
  ethnicities: [
    'Asian',
    'Black',
    'Hispanic/Latino',
    'Middle Eastern',
    'White',
    'Mixed',
    'Other'
  ],
  religions: [
    'Agnostic',
    'Atheist',
    'Buddhist',
    'Christian',
    'Hindu',
    'Jewish',
    'Muslim',
    'Spiritual',
    'Other'
  ],
  diets: [
    'Omnivore',
    'Vegetarian',
    'Vegan',
    'Pescatarian',
    'Kosher',
    'Halal'
  ],
  educationLevels: [
    'High School',
    'Some College',
    'Bachelors Degree',
    'Masters Degree',
    'Doctorate',
    'Professional Degree'
  ],
  incomeRanges: [
    'Prefer not to say',
    'Under $30,000',
    '$30,000 - $50,000',
    '$50,000 - $100,000',
    '$100,000 - $200,000',
    'Over $200,000'
  ],
  personalityTypes: [
    'INTJ', 'INTP', 'ENTJ', 'ENTP',
    'INFJ', 'INFP', 'ENFJ', 'ENFP',
    'ISTJ', 'ISFJ', 'ESTJ', 'ESFJ',
    'ISTP', 'ISFP', 'ESTP', 'ESFP'
  ],
  languages: [
    'English',
    'Spanish',
    'French',
    'German',
    'Italian',
    'Portuguese',
    'Chinese',
    'Japanese',
    'Korean',
    'Arabic',
    'Russian'
  ],
  dealBreakers: [
    'Smoking',
    'Drinking',
    'Different Religion',
    'Different Political Views',
    'Has Children',
    'Wants Children',
    'Long Distance',
    'Different Education Level'
  ]
} as const;

export const FREQUENCY_OPTIONS = [
  { value: 'never', label: 'Never' },
  { value: 'socially', label: 'Socially' },
  { value: 'regularly', label: 'Regularly' }
] as const;

export const RELATIONSHIP_GOALS = [
  { value: 'relationship', label: 'Long-term Relationship' },
  { value: 'casual', label: 'Casual Dating' },
  { value: 'friendship', label: 'Friendship' },
  { value: 'marriage', label: 'Marriage' }
] as const;