import { characters } from "./data.js";

export function allQuotes(characters) {
  return characters.flatMap((c) =>
    c.quotes.map((q) => ({ character: c.name, quote: q })),
  );
}

export function quotesPerCharacter(characters) {
  return Object.fromEntries(
    characters.map((c) => [c.name, c.quotes.length]),
  );
}

export function longestQuote(allQuotes) {
  return allQuotes.reduce((best, q) =>
    q.quote.length > best.quote.length ? q : best,
  );
}

if (import.meta.main) {
  const quotes = allQuotes(characters);
  console.log(`Total quotes: ${quotes.length}`);
  console.log(quotesPerCharacter(characters));
}
