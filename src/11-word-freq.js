import { characters } from "./data.js";

export function topQuoteWords(characters, top = 10, minLength = 3) {
  const freq = new Map();

  for (const c of characters) {
    for (const quote of c.quotes) {
      const tokens = quote.toLowerCase().match(/[a-z']+/g) ?? [];

      for (const token of tokens) {
        if (token.length < minLength) continue;
        freq.set(token, (freq.get(token) ?? 0) + 1);
      }
    }
  }

  return [...freq.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, top);
}

if (import.meta.main) {
  for (const [word, count] of topQuoteWords(characters)) {
    console.log(`${word.padEnd(12)}: ${count}`);
  }
}
