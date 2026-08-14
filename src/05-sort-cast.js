import { characters } from "./data.js";

export function sortByName(characters) {
  return [...characters].sort((a, b) => a.name.localeCompare(b.name));
}

export function sortByArcs(characters) {
  return [...characters].sort(
    (a, b) => b.arcs.length - a.arcs.length || a.name.localeCompare(b.name),
  );
}

if (import.meta.main) {
  console.log("By name:", sortByName(characters).slice(0, 3).map((c) => c.name));
  console.log(
    "By arcs:",
    sortByArcs(characters)
      .slice(0, 3)
      .map((c) => `${c.name} (${c.arcs.length} arcs)`),
  );
}
