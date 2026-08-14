import { assertEquals } from "jsr:@std/assert";

import { castForArc, castSizes } from "../src/06-cast-for-arc.js";
import { arcs, characters } from "../src/data.js";

Deno.test("B6: lista los personajes de un arco por su id", () => {
  const cast = castForArc(characters, "vermouth");

  assertEquals(cast.includes("Conan Edogawa"), true);
  assertEquals(cast.includes("Ai Haibara"), true);
  assertEquals(cast.includes("Vermouth"), true);
  assertEquals(cast.includes("Kazuha Toyama"), true);
});

Deno.test("B6: devuelve array vacío para un arco sin personajes", () => {
  assertEquals(castForArc(characters, "no-existe"), []);
});

Deno.test("B6: produce un resumen del tamaño del elenco ordenado", () => {
  const sizes = castSizes(characters, arcs);

  assertEquals(sizes.slice(0, 3), [
    { arc: "The Bourbon Arc", size: 17 },
    { arc: "Black Organization", size: 15 },
    { arc: "The Origin", size: 12 },
  ]);
});

Deno.test("B6: incluye los siete arcos de los metadatos", () => {
  const sizes = castSizes(characters, arcs);

  assertEquals(sizes.length, arcs.length);
});
