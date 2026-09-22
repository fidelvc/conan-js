import { assertEquals } from "jsr:@std/assert";

import { countQuotes } from "../../retos/05-count-quotes.js";
import { characters } from "../../src/data.js";

Deno.test("R5: cuenta las frases de Conan Edogawa", () => {
  assertEquals(countQuotes(characters[0]), 3);
});

Deno.test("R5: cuenta las frases de Gin", () => {
  const gin = characters.find((c) => c.id === "gin");
  assertEquals(countQuotes(gin), 1);
});

Deno.test("R5: devuelve 0 para un personaje sin frases", () => {
  assertEquals(countQuotes({ quotes: [] }), 0);
});