import { characters } from "../src/data.js";

/**
 * Tu tarea: contar cuántos personajes hay en el dataset.
 *
 * Recibe el array `characters` de src/data.js y devuelve un número
 * con el total de personajes.
 *
 * Pista: usa .length.
 *
 * Ejemplo:
 *   countCharacters(characters) // => 22
 */
export function countCharacters(characters) {
  // TODO: reemplaza el throw por tu implementación
  //throw new Error("TODO: implementar countCharacters");
  return characters.length;
}

if (import.meta.main) {
  console.log(countCharacters(characters));
}