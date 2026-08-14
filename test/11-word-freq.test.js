import { assertEquals } from "jsr:@std/assert";

import { topQuoteWords } from "../src/11-word-freq.js";
import { characters } from "../src/data.js";

Deno.test("I5: muestra las palabras más frecuentes", () => {
  const words = topQuoteWords(characters);

  assertEquals(words[0], ["the", 14]);
  assertEquals(words[1], ["never", 5]);
  assertEquals(words.some(([w, n]) => w === "detective" && n === 4), true);
});

Deno.test("I5: ignora las palabras de 2 letras o menos", () => {
  const words = topQuoteWords(characters);

  for (const [word] of words) {
    assertEquals(word.length >= 3, true);
  }
});

Deno.test("I5: respeta los límites `top` y `minLength`", () => {
  assertEquals(topQuoteWords(characters, 3).length, 3);
  assertEquals(topQuoteWords(characters, 10, 4).every(([w]) => w.length >= 4), true);
});

Deno.test("I5: ordena por frecuencia y luego alfabéticamente", () => {
  const words = topQuoteWords(characters, 100);
  const ties = words.filter(([, n]) => n === 4).map(([w]) => w);

  assertEquals(ties, [...ties].sort());
});
