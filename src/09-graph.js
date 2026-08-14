import { characters } from "./data.js";

export function buildDirectedGraph(characters) {
  const graph = new Map();

  for (const c of characters) {
    const edges = new Map();
    for (const r of c.relationships) edges.set(r.name, r.relation);
    graph.set(c.name, edges);
  }

  return graph;
}

export function undirectedAdjacency(characters) {
  const adj = new Map();

  for (const c of characters) {
    if (!adj.has(c.name)) adj.set(c.name, new Set());
    for (const r of c.relationships) {
      adj.get(c.name).add(r.name);
      if (!adj.has(r.name)) adj.set(r.name, new Set());
      adj.get(r.name).add(c.name);
    }
  }

  return adj;
}

if (import.meta.main) {
  const directed = buildDirectedGraph(characters);
  console.log(directed.get("Kaitou Kid"));

  const undirected = undirectedAdjacency(characters);
  console.log(undirected.get("Gin"));
}
