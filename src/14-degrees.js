import { characters } from "./data.js";
import { undirectedAdjacency } from "./09-graph.js";

export function degreesOfSeparation(adjacency, start, maxDepth) {
  const results = [];
  const visited = new Set([start]);

  let frontier = [start];
  let depth = 0;

  while (frontier.length > 0 && depth < maxDepth) {
    const next = [];

    for (const node of frontier) {
      for (const neighbor of adjacency.get(node) ?? []) {
        if (visited.has(neighbor)) continue;
        visited.add(neighbor);
        results.push({ name: neighbor, distance: depth + 1 });
        next.push(neighbor);
      }
    }

    frontier = next;
    depth += 1;
  }

  return results.sort((a, b) => a.distance - b.distance || a.name.localeCompare(b.name));
}

if (import.meta.main) {
  const adj = undirectedAdjacency(characters);
  console.table(degreesOfSeparation(adj, "Gin", 2));
}
