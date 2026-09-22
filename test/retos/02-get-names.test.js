import { assertEquals } from "jsr:@std/assert";

import { getNames } from "../../retos/02-get-names.js";
import { characters } from "../../src/data.js";

Deno.test("R2: devuelve todos los nombres en orden", () => {
  const names = getNames(characters);

  assertEquals(names.length, 22);
  assertEquals(names[0], "Conan Edogawa");
  assertEquals(names.at(-1), "Yusaku Kudo");
});

Deno.test("R2: incluye el nombre de Gin", () => {
  assertEquals(getNames(characters).includes("Gin"), true);
});

Deno.test("R2: no modifica el dataset", () => {
  const before = characters.length;
  getNames(characters);
  assertEquals(characters.length, before);
});