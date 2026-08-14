import { assertEquals } from "jsr:@std/assert";

import { paginate, paginatedCatalog } from "../src/16-paginated-catalog.js";
import { characters } from "../src/data.js";

Deno.test("A4: paginate reparte la lista en páginas del tamaño indicado", () => {
  const pages = [...paginate([1, 2, 3, 4, 5], 2)];

  assertEquals(pages, [[1, 2], [3, 4], [5]]);
});

Deno.test("A4: la última página puede ser corta", () => {
  const pages = [...paginate([1, 2, 3], 2)];

  assertEquals(pages[pages.length - 1], [3]);
});

Deno.test("A4: filtra, ordena y pagina el catálogo", () => {
  const pages = [];
  for (const page of paginatedCatalog(characters, { pageSize: 2, searchTerm: "organization" })) {
    pages.push(page.map((c) => c.name).join(", "));
  }

  assertEquals(pages, [
    "Ai Haibara, Akemi Miyano",
    "Gin, Hidemi Hondou",
    "Tooru Amuro, Vermouth",
    "Vodka",
  ]);
});

Deno.test("A4: es perezoso y no muta la fuente", () => {
  const before = characters.map((c) => c.name);

  for (const _page of paginatedCatalog(characters, { pageSize: 1, sortBy: "age" })) {
    // consumimos todo
  }

  assertEquals(characters.map((c) => c.name), before);
});
