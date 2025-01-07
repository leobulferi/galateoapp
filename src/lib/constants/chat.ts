export const CHAT_PLACEHOLDERS = {
  DEFAULT: 'Type something to get started.',
  LOADING: 'Loading...',
  REGISTERED: 'Describe your perfect date...'
} as const;

export type ChatPlaceholder = typeof CHAT_PLACEHOLDERS[keyof typeof CHAT_PLACEHOLDERS];