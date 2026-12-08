const QUOTE_API = 'https://dummyjson.com/quotes/random';

export async function fetchRandomQuote() {
  const response = await fetch(QUOTE_API);
  if (!response.ok) throw new Error('Quote request failed');
  const quote = await response.json();
  return { text: quote.quote, author: quote.author };
}
