import { assertEquals } from "jsr:@std/assert";

import { findDeclared, relationBetween } from "../src/08-relations.js";
import { characters } from "../src/data.js";

const byId = Object.fromEntries(characters.map((c) => [c.id, c]));
const conan = byId["conan-edogawa"];
const gin = byId.gin;
const kazuha = byId["kazuha-toyama"];
const haibara = byId["ai-haibara"];

Deno.test("I2: busca la etiqueta declarada por un personaje", () => {
  const declared = findDeclared(conan, "Gin");

  assertEquals(declared.relation, "Arch-enemy who is hunting the boy he saw");
});

Deno.test("I2: la comparación de nombres no distingue mayúsculas", () => {
  assertEquals(findDeclared(conan, "gIn").name, "Gin");
});

Deno.test("I2: resuelve la dirección directa", () => {
  assertEquals(
    relationBetween(conan, gin),
    "Conan Edogawa considers Gin their 'Arch-enemy who is hunting the boy he saw'.",
  );
});

Deno.test("I2: soporta la dirección inversa", () => {
  const ran = byId["ran-mouri"];
  const conanId = byId["conan-edogawa"];

  assertEquals(
    relationBetween(conanId, ran),
    "Conan Edogawa considers Ran Mouri their 'Childhood friend and love interest; he hides his identity from her'.",
  );
});

Deno.test("I2: mensaje claro cuando no hay vínculo directo", () => {
  assertEquals(
    relationBetween(kazuha, gin),
    "No direct relationship found between Kazuha Toyama and Gin.",
  );
});

Deno.test("I2: relación mutua de ambos lados", () => {
  const fromConan = findDeclared(conan, haibara.name);
  const fromHaibara = findDeclared(haibara, conan.name);

  assertEquals(fromConan.relation, "Fellow shrunken victim and trusted ally");
  assertEquals(fromHaibara.relation, "Fellow shrunken victim and trusted ally");
});
