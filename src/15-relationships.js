import { characters } from "./data.js";
import { buildDirectedGraph } from "./09-graph.js";

export function classifyRelationships(graph, characters) {
  const cast = new Set(characters.map((c) => c.name));
  const seen = new Set();
  const mutual = [];
  const oneWay = [];

  for (const [from, edges] of graph) {
    for (const to of edges.keys()) {
      if (!cast.has(to)) continue;

      const key = [from, to].sort().join("\u0000");
      if (seen.has(key)) continue;
      seen.add(key);

      if (graph.get(to)?.has(from)) {
        mutual.push({ from, to });
      } else {
        oneWay.push({ from, to });
      }
    }
  }

  return { mutual, oneWay, mutualCount: mutual.length, oneWayCount: oneWay.length };
}

if (import.meta.main) {
  const relationReport = classifyRelationships(buildDirectedGraph(characters), characters);
  console.log(`Mutual pairs: ${relationReport.mutualCount}`);
  console.log(`One-way pairs: ${relationReport.oneWayCount}`);
  console.log("Example:", relationReport.oneWay[0]);
}
