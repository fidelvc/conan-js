import { assertEquals } from "jsr:@std/assert";

import { undirectedAdjacency } from "../src/09-graph.js";
import { shortestPath } from "../src/13-shortest-path.js";
import { characters } from "../src/data.js";

const adj = undirectedAdjacency(characters);

Deno.test("A1: encuentra el camino más corto entre Gin y Kazuha", () => {
  assertEquals(
    shortestPath(adj, "Gin", "Kazuha Toyama"),
    ["Gin", "Conan Edogawa", "Ran Mouri", "Kazuha Toyama"],
  );
});

Deno.test("A1: un nodo a sí mismo devuelve [nodo]", () => {
  assertEquals(shortestPath(adj, "Gin", "Gin"), ["Gin"]);
});

Deno.test("A1: devuelve null si el objetivo no está conectado", () => {
  assertEquals(shortestPath(adj, "Gin", "No Existe"), null);
});

Deno.test("A1: el camino directo es de una arista", () => {
  assertEquals(shortestPath(adj, "Gin", "Vodka"), ["Gin", "Vodka"]);
});

Deno.test("A1: el camino de Conan a Gin es directo", () => {
  assertEquals(shortestPath(adj, "Conan Edogawa", "Gin"), ["Conan Edogawa", "Gin"]);
});
