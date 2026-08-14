import { assertEquals } from "jsr:@std/assert";

import { buildWikiReport } from "../src/19-wiki-report.js";
import { arcs, characters } from "../src/data.js";

const report = buildWikiReport(characters, arcs);

Deno.test("Proyecto: recuentos globales", () => {
  assertEquals(report.totalCharacters, 22);
  assertEquals(report.totalQuotes, 26);
  assertEquals(report.largestAffiliation, ["Black Organization", 6]);
});

Deno.test("Proyecto: tamaños de elenco por arco (top 3)", () => {
  assertEquals(report.arcSizes.slice(0, 3), [
    { name: "The Bourbon Arc", size: 17 },
    { name: "Black Organization", size: 15 },
    { name: "The Origin", size: 12 },
  ]);
});

Deno.test("Proyecto: personajes más conectados", () => {
  assertEquals(report.topConnected, [
    { name: "Conan Edogawa", relationships: 14, arcs: 7 },
    { name: "Vermouth", relationships: 8, arcs: 4 },
    { name: "Gin", relationships: 8, arcs: 4 },
  ]);
});

Deno.test("Proyecto: camino más corto Conan → Gin", () => {
  assertEquals(report.conanToGin, ["Conan Edogawa", "Gin"]);
});

Deno.test("Proyecto: informe de relaciones unidireccionales", () => {
  assertEquals(report.oneWay.length, 7);
  assertEquals(report.oneWay[0], { from: "Ran Mouri", to: "Ai Haibara" });
});
