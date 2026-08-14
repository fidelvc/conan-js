import { assertEquals } from "jsr:@std/assert";

import { findCharacter } from "../src/01-find-character.js";
import { characters } from "../src/data.js";

Deno.test("B1: búsqueda exacta sin distinguir mayúsculas ni espacios", () => {
  const hit = findCharacter(characters, "  KOGORO MOURI ");

  assertEquals(hit.id, "kogoro-mouri");
  assertEquals(hit.name, "Kogoro Mouri");
});

Deno.test("B1: búsqueda en minúsculas", () => {
  assertEquals(findCharacter(characters, "conan edogawa").id, "conan-edogawa");
});

Deno.test("B1: mensaje amigable cuando no hay coincidencia", () => {
  assertEquals(
    findCharacter(characters, "Lupin"),
    'No character found for "Lupin".',
  );
});

Deno.test("B1: no modifica el conjunto de datos", () => {
  const before = characters.length;
  findCharacter(characters, "gin");
  assertEquals(characters.length, before);
});
