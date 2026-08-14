import { assertEquals } from "jsr:@std/assert";

import { SCORES, search } from "../src/12-search.js";
import { characters } from "../src/data.js";

Deno.test("I6: puntúa más las coincidencias en nombre", () => {
  const results = search(characters, "Conan");

  assertEquals(results[0].name, "Conan Edogawa");
  assertEquals(results[0].score >= SCORES.name, true);
});

Deno.test("I6: busca por alias con la puntuación de alias", () => {
  const results = search(characters, "sherry");

  assertEquals(results.map(({ score, name }) => [score, name]), [
    [50, "Ai Haibara"],
    [50, "Akemi Miyano"],
    [10, "Vermouth"],
  ]);
});

Deno.test("I6: cada resultado incluye `score` y los datos completos", () => {
  const results = search(characters, "sherry");

  for (const result of results) {
    assertEquals(typeof result.score, "number");
    assertEquals(typeof result.id, "string");
    assertEquals(typeof result.name, "string");
  }
});

Deno.test("I6: sin coincidencias devuelve un array vacío", () => {
  assertEquals(search(characters, "lupin iii"), []);
});

Deno.test("I6: no distingue mayúsculas ni espacios", () => {
  const trimmed = search(characters, "  KOGORO ");
  const exact = search(characters, "kogoro");

  assertEquals(trimmed.length, exact.length);
});
