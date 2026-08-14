import { assertEquals } from "jsr:@std/assert";

import { buildDirectedGraph } from "../src/09-graph.js";
import { classifyRelationships } from "../src/15-relationships.js";
import { characters } from "../src/data.js";

const report = classifyRelationships(buildDirectedGraph(characters), characters);

Deno.test("A3: cuenta 46 pares mutuos y 7 unidireccionales", () => {
  assertEquals(report.mutualCount, 46);
  assertEquals(report.oneWayCount, 7);
});

Deno.test("A3: cada par se informa una sola vez", () => {
  const keys = new Set(
    [...report.mutual, ...report.oneWay].map(({ from, to }) =>
      [from, to].sort().join("\u0000"),
    ),
  );

  assertEquals(keys.size, report.mutualCount + report.oneWayCount);
});

Deno.test("A3: la lista de unidireccionales detecta vínculos no correspondidos", () => {
  assertEquals(report.oneWay[0], { from: "Ran Mouri", to: "Ai Haibara" });
  assertEquals(
    report.oneWay.some(({ from, to }) => from === "Sonoko Suzuki" && to === "Kaitou Kid"),
    true,
  );
});

Deno.test("A3: un par mutuo declara relación en ambos sentidos", () => {
  assertEquals(
    report.mutual.some(({ from, to }) => from === "Conan Edogawa" && to === "Gin"),
    true,
  );
});
