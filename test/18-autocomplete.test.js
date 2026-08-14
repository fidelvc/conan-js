import { assertEquals } from "jsr:@std/assert";

import { autocomplete, buildTrie } from "../src/18-autocomplete.js";
import { characters } from "../src/data.js";

const allNames = characters.flatMap((c) => [c.name, ...c.aliases]);
const trie = buildTrie(allNames);

Deno.test("A6: autocompleta por prefijo sin distinguir mayúsculas", () => {
  assertEquals(autocomplete(trie, "ko"), ["Kogoro Mouri"]);
  assertEquals(autocomplete(trie, "mi"), ["Miwako Sato"]);
});

Deno.test("A6: devuelve los nombres completos ordenados", () => {
  assertEquals(autocomplete(trie, "shi"), ["Shiho Miyano", "Shinichi Kudo"]);
});

Deno.test("A6: devuelve arrays vacíos si no hay coincidencias", () => {
  assertEquals(autocomplete(trie, "zzz"), []);
  assertEquals(autocomplete(trie, ""), allNames.sort());
});

Deno.test("A6: recorre los caracteres del prefijo en minúsculas", () => {
  assertEquals(autocomplete(trie, "KO"), autocomplete(trie, "ko"));
});
