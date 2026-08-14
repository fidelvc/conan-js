import { characters } from "./data.js";
import { undirectedAdjacency } from "./09-graph.js";

export function shortestPath(adjacency, start, goal) {
  if (!adjacency.has(start) || !adjacency.has(goal)) return null;
  if (start === goal) return [start];

  const queue = [start];
  const visited = new Set([start]);
  const parent = new Map([[start, null]]);

  while (queue.length > 0) {
    const node = queue.shift();

    for (const neighbor of adjacency.get(node) ?? []) {
      if (visited.has(neighbor)) continue;

      visited.add(neighbor);
      parent.set(neighbor, node);

      if (neighbor === goal) {
        const path = [];
        let cur = neighbor;
        while (cur !== null) {
          path.unshift(cur);
          cur = parent.get(cur);
        }
        return path;
      }

      queue.push(neighbor);
    }
  }

  return null;
}

if (import.meta.main) {
  const adj = undirectedAdjacency(characters);
  console.log(shortestPath(adj, "Gin", "Kazuha Toyama"));
}
