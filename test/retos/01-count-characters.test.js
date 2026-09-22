import { assertEquals } from "jsr:@std/assert";

import { countCharacters } from "../../retos/01-count-characters.js";
import { characters } from "../../src/data.js";

Deno.test("R1: cuenta el total de personajes", () => {
  assertEquals(countCharacters(characters), 22);
});

Deno.test("R1: con un dataset vacío devuelve 0", () => {
  assertEquals(countCharacters([]), 0);
});