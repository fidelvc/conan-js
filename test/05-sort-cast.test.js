import { assertEquals } from "jsr:@std/assert";

import { sortByArcs, sortByName } from "../src/05-sort-cast.js";
import { characters } from "../src/data.js";

Deno.test("B5: ordena alfabéticamente por nombre", () => {
  const sorted = sortByName(characters);

  assertEquals(sorted.slice(0, 3).map((c) => c.name), [
    "Ai Haibara",
    "Akemi Miyano",
    "Conan Edogawa",
  ]);
});

Deno.test("B5: ordena por número de arcos, primero los que más tienen", () => {
  const sorted = sortByArcs(characters);

  assertEquals(
    sorted.slice(0, 3).map((c) => `${c.name} (${c.arcs.length} arcs)`),
    ["Conan Edogawa (7 arcs)", "Hiroshi Agasa (6 arcs)", "Ran Mouri (6 arcs)"],
  );
});

Deno.test("B5: desempata por nombre cuando hay igual número de arcos", () => {
  const sorted = sortByArcs(characters);
  const six = sorted.filter((c) => c.arcs.length === 6).map((c) => c.name);

  assertEquals(six[0], "Hiroshi Agasa");
  assertEquals(six[1], "Ran Mouri");
});

Deno.test("B5: el array original no se modifica", () => {
  const before = characters.map((c) => c.name);
  sortByName(characters);
  sortByArcs(characters);
  assertEquals(characters.map((c) => c.name), before);
});
