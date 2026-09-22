import { assertEquals } from "jsr:@std/assert";

import { findById } from "../../retos/03-find-by-id.js";
import { characters } from "../../src/data.js";

Deno.test("R3: encuentra un personaje por su id", () => {
  const hit = findById(characters, "gin");

  assertEquals(hit.id, "gin");
  assertEquals(hit.name, "Gin");
});

Deno.test("R3: devuelve null cuando el id no existe", () => {
  assertEquals(findById(characters, "lupin"), null);
});