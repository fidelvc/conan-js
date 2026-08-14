import { arcs, characters } from "./data.js";
import { countBy } from "./03-count-by.js";
import { indexByArc } from "./07-index-by-arc.js";
import { buildDirectedGraph, undirectedAdjacency } from "./09-graph.js";
import { rankByConnections } from "./10-rank.js";
import { shortestPath } from "./13-shortest-path.js";
import { classifyRelationships } from "./15-relationships.js";

export function buildWikiReport(characters, arcs) {
  const totalQuotes = characters.reduce((n, c) => n + c.quotes.length, 0);

  const affiliations = countBy(characters, "affiliation");
  const largestAffiliation = Object.entries(affiliations).sort((a, b) => b[1] - a[1])[0];

  const cast = indexByArc(characters, arcs);
  const arcSizes = arcs
    .map((a) => ({ name: a.name, size: cast[a.id].length }))
    .sort((a, b) => b.size - a.size);

  const topConnected = rankByConnections(characters, 3);

  const adj = undirectedAdjacency(characters);
  const conanToGin = shortestPath(adj, "Conan Edogawa", "Gin");

  const { oneWay } = classifyRelationships(buildDirectedGraph(characters), characters);

  return {
    totalCharacters: characters.length,
    totalQuotes,
    largestAffiliation,
    arcSizes,
    topConnected,
    conanToGin,
    oneWay,
  };
}

export function printWikiReport(report) {
  console.log("=== Detective Conan — Data Report ===\n");
  console.log(`Total characters : ${report.totalCharacters}`);
  console.log(
    `Affiliations     : largest "${report.largestAffiliation[0]}" (${report.largestAffiliation[1]})`,
  );
  console.log(`Quotes collected : ${report.totalQuotes}\n`);

  console.log("Arc cast sizes (top 3):");
  report.arcSizes.slice(0, 3).forEach(({ name, size }) => console.log(`  ${name} : ${size}`));

  console.log("\nMost connected:");
  report.topConnected.forEach((c, i) =>
    console.log(`  #${i + 1} ${c.name.padEnd(18)} (${c.relationships} relationships)`),
  );

  const hops = report.conanToGin.length - 1;
  console.log(
    `\nShortest path Conan Edogawa → Gin: ${hops} ${hops === 1 ? "hop" : "hops"}`,
  );
  console.log(`  ${report.conanToGin.join(" → ")}`);

  console.log(`\nOne-way relationships (asymmetries in the data): ${report.oneWay.length}`);
  report.oneWay.forEach(({ from, to }) => console.log(`  ${from} → ${to}`));
}

if (import.meta.main) {
  printWikiReport(buildWikiReport(characters, arcs));
}
