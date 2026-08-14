import { assertEquals } from "jsr:@std/assert";

import { charactersByRole } from "../src/02-characters-by-role.js";
import { characters } from "../src/data.js";

Deno.test("B2: filtra por rol 'police'", () => {
  const result = charactersByRole(characters, "police");

  assertEquals(result.map((c) => c.name), [
    "Juzo Megure",
    "Miwako Sato",
    "Wataru Takagi",
  ]);
});

Deno.test("B2: filtra por rol 'fbi'", () => {
  const result = charactersByRole(characters, "fbi");

  assertEquals(result.map((c) => c.name), ["Shuichi Akai", "Jodie Starling"]);
});

Deno.test("B2: no distingue mayúsculas ni espacios", () => {
  assertEquals(charactersByRole(characters, "  POLICE ").length, 3);
});

Deno.test("B2: devuelve objetos proyectados { name, role, affiliation }", () => {
  const result = charactersByRole(characters, "police");

  assertEquals(Object.keys(result[0]).sort(), ["affiliation", "name", "role"]);
});

Deno.test("B2: no altera la entrada", () => {
  const before = characters.length;
  charactersByRole(characters, "police");
  assertEquals(characters.length, before);
});
