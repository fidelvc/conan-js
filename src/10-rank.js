import { characters } from "./data.js";

export function rankByConnections(characters, top = 5) {
  return characters
    .map((c) => ({
      name: c.name,
      relationships: c.relationships.length,
      arcs: c.arcs.length,
    }))
    .sort((a, b) => b.relationships - a.relationships || b.arcs - a.arcs)
    .slice(0, top);
}

if (import.meta.main) {
  rankByConnections(characters, 3).forEach((r, i) =>
    console.log(`Rank ${i + 1}: ${r.name.padEnd(16)} — ${r.relationships} relationships`),
  );
}
