import { assertEquals } from "jsr:@std/assert";

import { rankByConnections } from "../src/10-rank.js";
import { characters } from "../src/data.js";

Deno.test("I4: clasifica a los más conectados", () => {
  const top = rankByConnections(characters, 3);

  assertEquals(top[0], { name: "Conan Edogawa", relationships: 14, arcs: 7 });
  assertEquals(top[1], { name: "Vermouth", relationships: 8, arcs: 4 });
  assertEquals(top[2], { name: "Gin", relationships: 8, arcs: 4 });
});

Deno.test("I4: desempata por número de arcos", () => {
  const top = rankByConnections(characters, 10);

  for (let i = 1; i < top.length; i += 1) {
    const prev = top[i - 1];
    const cur = top[i];
    const orderOk =
      prev.relationships > cur.relationships ||
      (prev.relationships === cur.relationships && prev.arcs >= cur.arcs);
    assertEquals(orderOk, true);
  }
});

Deno.test("I4: respeta el límite `top`", () => {
  assertEquals(rankByConnections(characters, 2).length, 2);
  assertEquals(rankByConnections(characters).length, 5);
});

Deno.test("I4: devuelve objetos ligeros { name, relationships, arcs }", () => {
  const top = rankByConnections(characters, 1);

  assertEquals(Object.keys(top[0]).sort(), ["arcs", "name", "relationships"]);
});
