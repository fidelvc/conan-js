import { arcs, characters } from "./data.js";

export function castForArc(characters, arcId) {
  return characters
    .filter((c) => c.arcs.includes(arcId))
    .map((c) => c.name);
}

export function castSizes(characters, arcs) {
  return arcs
    .map((a) => ({ arc: a.name, size: castForArc(characters, a.id).length }))
    .sort((x, y) => y.size - x.size);
}

if (import.meta.main) {
  console.log("Vermouth arc:", castForArc(characters, "vermouth"));
  console.log("---");
  castSizes(characters, arcs).forEach(({ arc, size }) =>
    console.log(`${arc}: ${size}`),
  );
}
