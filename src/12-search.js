import { characters } from "./data.js";

export const SCORES = {
  name: 100,
  aliases: 50,
  role: 30,
  affiliation: 20,
  history: 10,
};

export function search(characters, query) {
  const q = query.trim().toLowerCase();
  const results = [];

  for (const c of characters) {
    let score = 0;
    if (c.name.toLowerCase().includes(q)) score += SCORES.name;
    if (c.aliases.some((a) => a.toLowerCase().includes(q))) score += SCORES.aliases;
    if (c.role.toLowerCase().includes(q)) score += SCORES.role;
    if (c.affiliation.toLowerCase().includes(q)) score += SCORES.affiliation;
    if (c.history.toLowerCase().includes(q)) score += SCORES.history;

    if (score > 0) results.push({ score, ...c });
  }

  return results.sort((a, b) => b.score - a.score);
}

if (import.meta.main) {
  search(characters, "organization").forEach(({ score, name }) =>
    console.log(`${score}\t${name}`),
  );
}
