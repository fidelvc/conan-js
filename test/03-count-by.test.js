import { assertEquals } from "jsr:@std/assert";

import { countBy } from "../src/03-count-by.js";
import { characters } from "../src/data.js";

Deno.test("B3: cuenta por afiliación", () => {
  const counts = countBy(characters, "affiliation");

  assertEquals(counts["Black Organization"], 6);
  assertEquals(counts["Mori Detective Agency"], 4);
  assertEquals(counts["Tokyo Metropolitan Police"], 3);
  assertEquals(counts["FBI"], 2);
});

Deno.test("B3: cuenta por estado", () => {
  const counts = countBy(characters, "status");

  assertEquals(counts.active, 21);
  assertEquals(counts.deceased, 1);
});

Deno.test("B3: el helper es genérico y no fija claves", () => {
  const roles = countBy(characters, "role");

  assertEquals(roles.Police, 3);
  assertEquals(roles["FBI agent"], 2);
  assertEquals(roles.Protagonist, 1);
});

Deno.test("B3: la suma de todos los recuentos es el total del elenco", () => {
  const counts = countBy(characters, "affiliation");
  const total = Object.values(counts).reduce((a, b) => a + b, 0);

  assertEquals(total, characters.length);
});
