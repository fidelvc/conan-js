import { assertEquals } from "jsr:@std/assert";

import { normalizeDataset } from "../src/17-normalize.js";
import { characters } from "../src/data.js";

Deno.test("A5: el conjunto limpio no tiene problemas", () => {
  const { problems } = normalizeDataset(characters);

  assertEquals(problems.length, 0);
});

Deno.test("A5: conserva el número de personajes", () => {
  const { characters: clean } = normalizeDataset(characters);

  assertEquals(clean.length, characters.length);
});

Deno.test("A5: devuelve copias sin mutar la entrada", () => {
  const before = characters.map((c) => c.name);
  normalizeDataset(characters);
  assertEquals(characters.map((c) => c.name), before);
});

Deno.test("A5: no comparte referencias con la fuente", () => {
  const { characters: clean } = normalizeDataset(characters);

  assertEquals(clean[0] === characters[0], false);
  assertEquals(clean[0].aliases === characters[0].aliases, false);
});

Deno.test("A5: reporta violaciones de campos obligatorios", () => {
  const dirty = [
    { id: "x", name: "X", aliases: [], relationships: [], quotes: [] },
  ];
  const { problems } = normalizeDataset(dirty);

  assertEquals(problems.length, 6);
  assertEquals(problems.includes('x: missing "role"'), true);
});

Deno.test("A5: reporta ids duplicados", () => {
  const dirty = [
    { id: "dup", name: "A", aliases: [], relationships: [], quotes: [], arcs: [] },
    { id: "dup", name: "B", aliases: [], relationships: [], quotes: [], arcs: [] },
  ];
  const { problems } = normalizeDataset(dirty);

  assertEquals(problems.some((p) => p.startsWith('Duplicate or missing id: "dup"')), true);
});
