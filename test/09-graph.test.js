import { assertEquals } from "jsr:@std/assert";

import { buildDirectedGraph, undirectedAdjacency } from "../src/09-graph.js";
import { characters } from "../src/data.js";

Deno.test("I3: el grafo dirigido guarda etiquetas por vecino", () => {
  const graph = buildDirectedGraph(characters);
  const kidEdges = graph.get("Kaitou Kid");

  assertEquals(kidEdges instanceof Map, true);
  assertEquals(kidEdges.get("Conan Edogawa"), "Rival who often foils his heists");
});

Deno.test("I3: todos los nodos del elenco son alcanzables", () => {
  const graph = buildDirectedGraph(characters);

  for (const c of characters) {
    assertEquals(graph.has(c.name), true);
  }
});

Deno.test("I3: la adyacencia no dirigida es simétrica", () => {
  const adj = undirectedAdjacency(characters);

  for (const [name, neighbors] of adj) {
    for (const neighbor of neighbors) {
      assertEquals(adj.has(neighbor), true);
      assertEquals(adj.get(neighbor).has(name), true);
    }
  }
});

Deno.test("I3: incluye vecinos que no están en el elenco", () => {
  const adj = undirectedAdjacency(characters);

  assertEquals(adj.has("Vodka"), true);
  assertEquals(adj.get("Gin").has("Vodka"), true);
});

Deno.test("I3: los vecinos de Gin incluyen a sus contactos directos", () => {
  const adj = undirectedAdjacency(characters);
  const gin = adj.get("Gin");

  for (const name of ["Vodka", "Akemi Miyano", "Conan Edogawa", "Shuichi Akai"]) {
    assertEquals(gin.has(name), true);
  }
});
