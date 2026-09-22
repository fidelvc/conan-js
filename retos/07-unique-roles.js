import { characters } from "../src/data.js";

/**
 * Tu tarea: devolver los roles distintos que existen en el dataset.
 *
 * Recibe el array `characters` y devuelve un array de strings con los
 * roles (propiedad `role`) sin repetir.
 *
 * Pistas: .map() + new Set(...).
 *
 * Ejemplo:
 *   uniqueRoles(characters).length // => 14 roles distintos
 */
export function uniqueRoles(characters) {
  // TODO: reemplaza el throw por tu implementación
  throw new Error("TODO: implementar uniqueRoles");
}

if (import.meta.main) {
  console.log(uniqueRoles(characters));
}