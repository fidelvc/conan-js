import { assertEquals } from "jsr:@std/assert";

import { undirectedAdjacency } from "../src/09-graph.js";
import { degreesOfSeparation } from "../src/14-degrees.js";
import { characters } from "../src/data.js";

const adj = undirectedAdjacency(characters);

Deno.test("A2: distancia 1 devuelve los vecinos directos", () => {
  const results = degreesOfSeparation(adj, "Gin", 1);

  assertEquals(results.length, 8);
  for (const r of results) {
    assertEquals(r.distance, 1);
  }
});

Deno.test("A2: excluye al personaje inicial", () => {
  const results = degreesOfSeparation(adj, "Gin", 2);

  assertEquals(results.some((r) => r.name === "Gin"), false);
});

Deno.test("A2: respeta la profundidad máxima", () => {
  const results = degreesOfSeparation(adj, "Gin", 2);

  for (const r of results) {
    assertEquals(r.distance <= 2, true);
  }
});

Deno.test("A2: ordena por distancia y luego por nombre", () => {
  const results = degreesOfSeparation(adj, "Gin", 2);

  for (let i = 1; i < results.length; i += 1) {
    const prev = results[i - 1];
    const cur = results[i];
    const orderOk =
      prev.distance < cur.distance ||
      (prev.distance === cur.distance && prev.name.localeCompare(cur.name) <= 0);
    assertEquals(orderOk, true);
  }
});

Deno.test("A2: no repite personajes", () => {
  const results = degreesOfSeparation(adj, "Gin", 2);
  const names = new Set(results.map((r) => r.name));

  assertEquals(names.size, results.length);
});
