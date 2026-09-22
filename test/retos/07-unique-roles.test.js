import { assertEquals } from "jsr:@std/assert";

import { uniqueRoles } from "../../retos/07-unique-roles.js";
import { characters } from "../../src/data.js";

Deno.test("R7: devuelve 14 roles distintos", () => {
  assertEquals(uniqueRoles(characters).length, 14);
});

Deno.test("R7: no repite roles", () => {
  const roles = uniqueRoles(characters);
  assertEquals(new Set(roles).size, roles.length);
});

Deno.test("R7: incluye roles clave", () => {
  const roles = uniqueRoles(characters);
  assertEquals(roles.includes("Police"), true);
  assertEquals(roles.includes("FBI agent"), true);
  assertEquals(roles.includes("Black Organization"), true);
});