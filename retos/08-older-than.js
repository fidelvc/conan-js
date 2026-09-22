import { characters } from "../src/data.js";

/**
 * Tu tarea: devolver los nombres de los personajes con más de `minAge` años.
 *
 * Recibe el array `characters` y un número `minAge`, y devuelve un array
 * de strings con los nombres de los personajes cuya edad es estrictamente
 * mayor que `minAge`.
 *
 * Pistas: .filter() + .map().
 *
 * Ejemplo:
 *   olderThan(characters, 30).length // => 7 personajes mayores de 30
 */
export function olderThan(characters, minAge) {
  // TODO: reemplaza el throw por tu implementación
  throw new Error("TODO: implementar olderThan");
}

if (import.meta.main) {
  console.log(olderThan(characters, 30));
}