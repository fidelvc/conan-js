import { assertEquals } from "jsr:@std/assert";

import { activeNames } from "../../retos/04-active-names.js";
import { characters } from "../../src/data.js";

Deno.test("R4: devuelve solo personajes activos", () => {
  const names = activeNames(characters);

  assertEquals(names.length, 21);
  assertEquals(names.includes("Akemi Miyano"), false);
  assertEquals(names.includes("Conan Edogawa"), true);
});

Deno.test("R4: todos los resultados tienen status active", () => {
  const actives = characters.filter((c) => activeNames(characters).includes(c.name));
  assertEquals(actives.length, 21);
  assertEquals(actives.every((c) => c.status === "active"), true);
});