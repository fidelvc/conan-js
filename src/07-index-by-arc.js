import { arcs, characters } from "./data.js";

export function indexByArc(characters, arcs) {
  const index = Object.fromEntries(arcs.map((a) => [a.id, []]));

  for (const c of characters) {
    for (const arcId of c.arcs) {
      index[arcId]?.push(c.name);
    }
  }

  return index;
}

if (import.meta.main) {
  const cast = indexByArc(characters, arcs);
  for (const arc of arcs) {
    console.log(`${arc.name} (${cast[arc.id].length}): ${cast[arc.id].join(", ")}`);
  }
}
