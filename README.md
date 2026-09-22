# Conan JS — Práctica de manipulación de datos en JavaScript

Proyecto de práctica con 19 ejercicios de JavaScript (niveles Básico, Intermedio,
Avanzado y proyecto final) basados en el elenco de *Detective Conan*, resueltos
como módulos probados con **Deno** y su test runner integrado.

## Requisitos

- [Deno](https://deno.com/) ≥ 2 (test runner y ejecución incluidos, sin dependencias).

## Estructura

```
conan-js/
├── EJERCICIOS.md            # enunciados, soluciones y valores de referencia
├── deno.json                # tareas: test, test:watch, check
├── src/
│   ├── data.js              # dataset compartido (arcs + characters)
│   ├── 01-find-character.js # ejercicio B1 — hasta 19-wiki-report.js (proyecto final)
│   └── ...
└── test/
    ├── 01-find-character.test.js
    └── ...                  # un test por ejercicio, espejo de src/
```

Cada `src/NN-*.js` es un **módulo ESM**: importa el dataset desde `data.js` y
exporta las funciones del enunciado. La salida de demostración solo se ejecuta
con `deno run` (guard `import.meta.main`), de modo que los tests no imprimen ruido.

## Uso

```bash
# Ejecutar toda la suite de tests
deno test

# Un solo ejercicio
deno test test/07-index-by-arc.test.js

# Re-ejecutar automáticamente al guardar (ciclo rojo → verde)
deno task test:watch

# Ejecutar un ejercicio como script (muestra la demo del enunciado)
deno run src/19-wiki-report.js

# Type-check de src y test
deno task check
```

## Cómo se construyó

1. **Dataset centralizado.** El documento expone las soluciones como scripts que
   usan `characters` y `arcs` como variables globales. Para hacerlas testeables se
   extrajeron los dos bloques de datos a `src/data.js` con `export`.

2. **Ejercicios como módulos.** Cada solución se copió del enunciado a
   `src/NN-*.js` y se exportó como función pura que recibe `characters`/`arcs` por
   parámetro (p. ej. `findCharacter(characters, query)`). Así es comprobable y
   no muta el dataset. Los ejercicios que dependen de helpers anteriores los
   importan (ej. `13-shortest-path` usa `undirectedAdjacency` de `09-graph`).

3. **Tests contra el enunciado.** Cada `test/NN-*.test.js` importa el módulo y
   compara contra los **valores de salida documentados** (ground truth):
   26 frases, elenco de "The Bourbon Arc" = 17, 46 relaciones mutuas / 7
   unidireccionales, `autocomplete(trie, "ko")` → `["Kogoro Mouri"]`, etc.

4. **Verificación.** Todos los valores esperados se comprobaron ejecutando el
   código real antes de fijarlos en los tests (algunos ejemplos del enunciado son
   ilustrativos, p. ej. la frase más larga real es de Juzo Megure).

## Cómo añadir un test nuevo

Los tests usan el importador estándar de Deno (`Deno.test`) y las aserciones de
`jsr:@std/assert`. Ejemplo mínimo:

```js
import { assertEquals } from "jsr:@std/assert";
import { findCharacter } from "../src/01-find-character.js";
import { characters } from "../src/data.js";

Deno.test("B1: busca sin distinguir mayúsculas", () => {
  const hit = findCharacter(characters, "KOGORO MOURI");
  assertEquals(hit.id, "kogoro-mouri");
});
```

Pasos para ampliar los tests de un ejercicio:

1. **Importa** el módulo del ejercicio y, si lo necesitas, `data.js`.
2. Escribe cada caso con `Deno.test("<nombre>", () => { ... })`.
3. Usa aserciones de `jsr:@std/assert`: `assertEquals`, `assert`, `assertArrayIncludes`, `assertObjectMatch`, `assertThrows`.
4. Cubre los tres tipos de casos:
   - **caso feliz** (el ejemplo del enunciado);
   - **caso límite** (vacío, no encontrado, página corta, nodos desconectados);
   - **invariante** (no mutar la entrada, orden estable, unicidad).
5. Ejecuta `deno test test/NN-*.test.js`.

### Recomendaciones

- Verifica el resultado real antes de escribir la aserción: `deno eval` o un
  `console.log` temporal te dan el valor exacto esperado.
- Si el código aún no existe, escribe primero el test y déjalo fallar (rojo),
  después implementa la función y vuelve a ejecutar hasta que pase (verde).
- Los ejercicios avanzados se testean mejor pasando fixtures pequeños
  (grafos, arrays de 2-3 personajes) además del dataset completo.

## Retos por resolver (`retos/`)

En la carpeta `retos/` tienes **8 ejercicios base para resolver tú mismo**,
ordenados de menor a mayor dificultad. A diferencia de `src/` (soluciones ya
hechas), cada archivo es un *stub* con un `TODO` y un JSDoc con el enunciado.

```bash
# Ver todos los tests en rojo (fallan: aún no están resueltos)
deno task test:retos

# Un reto concreto
deno test test/retos/04-active-names.test.js

# Reto 04 resuelto desde la solución de src/ (referencia)
deno test src/04-quotes.js
```

**Cómo resolverlos:**

1. Ábrelo en tu editor (p. ej. `retos/04-active-names.js`), lee el JSDoc y
   reemplaza el `throw new Error(...)` por tu implementación.
2. Ejecuta `deno task test:retos` o el test del reto hasta que pase (verde).
3. Remata con `deno task check`.

Todos los retos usan el mismo dataset (`src/data.js`) y se verifican con tests
en `test/retos/NN-*.test.js`.

## Retos extra (ampliaciones sugeridas)

- B1: búsqueda por alias con `includes`.
- I6: consultas multi-palabra con semántica AND.
- A3: mostrar la etiqueta de relación de cada par unidireccional.
- Proyecto final: función `toCSV(report)` y bandera `--json`.
