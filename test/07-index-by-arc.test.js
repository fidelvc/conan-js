import { assertEquals } from "jsr:@std/assert";

import { indexByArc } from "../src/07-index-by-arc.js";
import { arcs, characters } from "../src/data.js";

Deno.test("I1: los siete arcos están presentes como claves", () => {
  const index = indexByArc(characters, arcs);

  assertEquals(Object.keys(index).sort(), [
    "black-organization",
    "bourbon",
    "haibara-scp",
    "origin",
    "phantom-thief-kid",
    "rum",
    "vermouth",
  ]);
});

Deno.test("I1: precarga arcos vacíos desde los metadatos", () => {
  const index = indexByArc(characters, arcs);

  for (const arc of arcs) {
    assertEquals(Array.isArray(index[arc.id]), true);
  }
});

Deno.test("I1: agrupa los nombres por arco", () => {
  const index = indexByArc(characters, arcs);

  assertEquals(index["phantom-thief-kid"], [
    "Conan Edogawa",
    "Ran Mouri",
    "Kogoro Mouri",
    "Kaitou Kid",
    "Juzo Megure",
    "Sonoko Suzuki",
  ]);
});

Deno.test("I1: conserva el orden de los personajes del array", () => {
  const index = indexByArc(characters, arcs);

  assertEquals(index["origin"][0], "Conan Edogawa");
  assertEquals(index["origin"][index["origin"].length - 1], "Yusaku Kudo");
});
