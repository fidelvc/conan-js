import { characters } from "./data.js";

export function findCharacter(characters, query) {
  const needle = query.trim().toLowerCase();

  const hit = characters.find((c) => c.name.toLowerCase() === needle);

  return hit ?? `No character found for "${query.trim()}".`;
}

if (import.meta.main) {
  console.log(findCharacter(characters, "  KOGORO MOURI "));
}
