import { characters } from "./data.js";

export function charactersByRole(characters, role) {
  const needle = role.trim().toLowerCase();

  return characters
    .filter((c) => c.role.toLowerCase().includes(needle))
    .map((c) => ({ name: c.name, role: c.role, affiliation: c.affiliation }));
}

if (import.meta.main) {
  console.log(charactersByRole(characters, "police"));
  console.log(charactersByRole(characters, "fbi"));
}
