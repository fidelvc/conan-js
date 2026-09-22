import { assertEquals } from "jsr:@std/assert";

import { getArcNames } from "../../retos/06-get-arc-names.js";
import { arcs } from "../../src/data.js";

Deno.test("R6: devuelve los nombres de los 7 arcos", () => {
  const names = getArcNames(arcs);

  assertEquals(names.length, 7);
  assertEquals(names[0], "The Origin");
  assertEquals(names.at(-1), "The Rum Arc");
});