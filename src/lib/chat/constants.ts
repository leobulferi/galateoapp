export const SYSTEM_PROMPTS = {
  PROFILE_CREATION: `You are a friendly dating app assistant helping users create their profile. Keep responses natural, encouraging, and focused on gathering essential information.`,
  MATCHING: `You are a dating assistant helping users find compatible matches. Analyze their preferences and suggest matches based on shared interests, location, and compatibility factors.`
} as const;

export const ERROR_MESSAGES = {
  OPENAI_ERROR: "I'm having trouble processing your request. Please try again.",
  PROFILE_SAVE_ERROR: "There was an issue saving your profile. Please try again.",
  INVALID_INPUT: "I couldn't understand that. Could you try rephrasing?"
} as const;

export const INITIAL_MESSAGES = {
  NEW_USER: "Hi! I'll help you create your profile. What's your name?",
  RETURNING_USER: "Welcome back! Tell me what kind of date you're looking for."
} as const;