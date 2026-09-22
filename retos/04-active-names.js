import { characters } from "../src/data.js";

/**
 * Tu tarea: devolver los nombres de los personajes "activos".
 *
 * Un personaje está activo cuando su propiedad `status` vale "active".
 * Filtra el dataset y devuelve solo los nombres (array de strings).
 *
 * Pistas: .filter() + .map().
 *
 * Ejemplo:
 *   activeNames(characters).length // => 21 (todos menos Akemi Miyano, fallecida)
 */
export function activeNames(characters) {
  // TODO: reemplaza el throw por tu implementación
  throw new Error("TODO: implementar activeNames");
}

if (import.meta.main) {
  console.log(activeNames(characters));
}