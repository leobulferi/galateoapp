export class OpenAIError extends Error {
  constructor(message: string, public code?: string) {
    super(message);
    this.name = 'OpenAIError';
  }
}

export function handleOpenAIError(error: any): never {
  console.error('OpenAI API Error:', error);

  if (error?.response?.status === 401) {
    throw new OpenAIError('Invalid API key', 'INVALID_API_KEY');
  }

  if (error?.response?.status === 429) {
    throw new OpenAIError('Rate limit exceeded', 'RATE_LIMIT');
  }

  throw new OpenAIError(
    error?.message || 'An error occurred while processing your request'
  );
}