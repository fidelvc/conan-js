import { characters } from "../src/data.js";

/**
 * Tu tarea: contar cuántas frases célebres tiene un personaje.
 *
 * Recibe un objeto personaje (con la propiedad `quotes`, un array de
 * strings) y devuelve cuántas frases tiene.
 *
 * Pistas: usa la propiedad `.length` del array de quotes.
 *
 * Ejemplo:
 *   countQuotes(characters[0]) // => 3 (Conan Edogawa)
 *   countQuotes({ quotes: [] }) // => 0
 */
export function countQuotes(character) {
  // TODO: reemplaza el throw por tu implementación
  throw new Error("TODO: implementar countQuotes");
}

if (import.meta.main) {
  console.log(countQuotes(characters[0]));
}