import { characters } from "./data.js";

export const REQUIRED_FIELDS = ["name", "role", "occupation", "affiliation", "status", "history", "arcs"];

export function normalizeDataset(characters) {
  const seenIds = new Set();
  const problems = [];

  const clean = characters.map((c) => {
    if (!c.id || seenIds.has(c.id)) {
      problems.push(`Duplicate or missing id: "${c.id}"`);
    }
    if (c.id) seenIds.add(c.id);

    for (const field of REQUIRED_FIELDS) {
      if (c[field] == null) problems.push(`${c.id ?? "<no-id>"}: missing "${field}"`);
    }

    const aliases = [...new Set(c.aliases.map((a) => a.trim()).filter(Boolean))];
    const relationships = c.relationships.map((r) => ({
      ...r,
      name: r.name.trim(),
      relation: r.relation.trim(),
    }));
    const quotes = c.quotes.map((q) => q.trim()).filter(Boolean);

    return { ...c, aliases, relationships, quotes };
  });

  return { characters: clean, problems };
}

if (import.meta.main) {
  const { characters: cleanCast, problems } = normalizeDataset(characters);
  console.log(`Problems found: ${problems.length}`);
  problems.forEach((p) => console.log(" -", p));
}
