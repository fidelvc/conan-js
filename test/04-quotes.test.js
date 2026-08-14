import { assertEquals } from "jsr:@std/assert";

import { allQuotes, longestQuote, quotesPerCharacter } from "../src/04-quotes.js";
import { characters } from "../src/data.js";

Deno.test("B4: recopila todas las frases de la serie", () => {
  const quotes = allQuotes(characters);

  assertEquals(quotes.length, 26);
  assertEquals(quotes[0], {
    character: "Conan Edogawa",
    quote: "The truth is always just one.",
  });
});

Deno.test("B4: conserva el orden original de los personajes", () => {
  const quotes = allQuotes(characters);

  assertEquals(quotes[quotes.length - 1], {
    character: "Yusaku Kudo",
    quote: "A good story is a puzzle the reader wants to fall into.",
  });
});

Deno.test("B4: cuenta las frases por personaje", () => {
  const perCharacter = quotesPerCharacter(characters);

  assertEquals(perCharacter["Conan Edogawa"], 3);
  assertEquals(perCharacter["Kaitou Kid"], 1);
  assertEquals(perCharacter["Kogoro Mouri"], 1);
});

Deno.test("B4: encuentra la frase más larga", () => {
  const quotes = allQuotes(characters);
  const longest = longestQuote(quotes);

  assertEquals(
    longest.quote,
    "I have seen many detectives, but none who puts the culprit to sleep before the deduction.",
  );
});
