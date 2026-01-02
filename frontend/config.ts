export const API_KEY = process.env.NEXT_PUBLIC_EXCHANGE_RATE_API_KEY || '';

if (!API_KEY) {
  console.warn('Warning: NEXT_PUBLIC_EXCHANGE_RATE_API_KEY is not set in environment variables');
}
