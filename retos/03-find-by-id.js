import { characters } from "../src/data.js";

/**
 * Tu tarea: buscar un personaje por su id exacto.
 *
 * Recibe el array `characters` y un `id` (string) y devuelve el objeto
 * del personaje que tenga ese id. Si no existe, devuelve null.
 *
 * Pista: usa .find().
 *
 * Ejemplo:
 *   findById(characters, "gin").name  // => "Gin"
 *   findById(characters, "lupin")     // => null
 */
export function findById(characters, id) {
  // TODO: reemplaza el throw por tu implementación
  throw new Error("TODO: implementar findById");
}

if (import.meta.main) {
  console.log(findById(characters, "gin"));
}