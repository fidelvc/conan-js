import { assertEquals } from "jsr:@std/assert";

import { olderThan } from "../../retos/08-older-than.js";
import { characters } from "../../src/data.js";

Deno.test("R8: mayores de 30 años", () => {
  const names = olderThan(characters, 30);

  assertEquals(names.length, 7);
  assertEquals(names.includes("Kogoro Mouri"), true);
  assertEquals(names.includes("Gin"), true);
  assertEquals(names.includes("Ran Mouri"), false);
});

Deno.test("R8: con edad límite alta no devuelve nada", () => {
  assertEquals(olderThan(characters, 60), []);
});