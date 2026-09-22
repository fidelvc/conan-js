# Introducción a los tests con Deno

Guía básica para empezar a escribir tests con **Deno**, el runner de tests
integrado con el que está construido este proyecto. No hace falta instalar nada:
`deno test` viene con la herramienta.

## 1. Qué es un test

Un test es una función que verifica que una parte del código (función, módulo)
produce el resultado esperado. Si no se cumple, el test falla y te avisa.

En Deno un test se declara con `Deno.test`:

```js
import { assertEquals } from "jsr:@std/assert";

Deno.test("suma dos números", () => {
  assertEquals(1 + 1, 2);
});
```

`Deno.test("<descripción>", () => { ... })` registra el test, y dentro va la
comprobación. La descripción debe decir **qué se está verificando**, no cómo.

## 2. Ejecutar los tests

```bash
# Toda la suite (descubre automáticamente los archivos *.test.js)
deno test

# Un solo archivo
deno test test/01-find-character.test.js

# Filtrar por nombre del test
deno test --filter "B1"

# Re-ejecutar al guardar
deno task test:watch
```

En este proyecto: `deno test` ejecuta `test/*.test.js`, que importan los módulos
de `src/`. Cada `Deno.test` es un caso independiente: si uno falla, los demás
siguen corriendo.

## 3. Las aserciones

Las aserciones son las funciones que comprueban resultados. Se importan del
estándar de Deno:

```js
import {
  assert,
  assertEquals,
  assertArrayIncludes,
  assertObjectMatch,
  assertThrows,
} from "jsr:@std/assert";
```

| Aserción | Comprueba | Ejemplo |
|---|---|---|
| `assertEquals(a, b)` | Igualdad profunda (arrays, objetos, strings) | `assertEquals(quotes.length, 26)` |
| `assert(valor)` | Que el valor sea truthy | `assert(index.has("origin"))` |
| `assertArrayIncludes(arr, sub)` | Que `arr` contenga todos los de `sub` | `assertArrayIncludes(cast, ["Conan Edogawa"])` |
| `assertObjectMatch(obj, parcial)` | Que `obj` tenga las propiedades dadas | `assertObjectMatch(hit, { id: "gin" })` |
| `assertThrows(fn)` | Que `fn` lance una excepción | `assertThrows(() => JSON.parse("no json"))` |

Regla de oro: usa la aserción **más específica** posible. Prefiere
`assertEquals` a `assert(a === b)`, porque el mensaje de error mostrará el diff
real entre los dos valores.

## 4. Cómo se organiza un test en este proyecto

Cada archivo de test importa el módulo que quiere validar y el dataset si lo
necesita:

```js
// test/01-find-character.test.js
import { assertEquals } from "jsr:@std/assert";
import { findCharacter } from "../src/01-find-character.js";
import { characters } from "../src/data.js";

Deno.test("B1: búsqueda sin distinguir mayúsculas ni espacios", () => {
  const hit = findCharacter(characters, "  KOGORO MOURI ");
  assertEquals(hit.id, "kogoro-mouri");
});
```

Nombrado: `test/<mismo-nombre-que-src>.test.js`. Así cada ejercicio tiene su
espejo.

## 5. Qué casos cubrir en cada test

Un test bueno cubre, al menos, tres tipos de casos:

**Caso feliz** — el ejemplo del enunciado:

```js
Deno.test("B1: encuentra al personaje por nombre exacto", () => {
  const hit = findCharacter(characters, "Gin");
  assertEquals(hit.id, "gin");
});
```

**Caso límite** — bordes, ausencias, entradas raras:

```js
Deno.test("B1: devuelve mensaje amigable si no existe", () => {
  assertEquals(findCharacter(characters, "Lupin"), 'No character found for "Lupin".');
});

Deno.test("A1: devuelve null si el objetivo no está conectado", () => {
  assertEquals(shortestPath(adj, "Gin", "No Existe"), null);
});
```

**Invariante** — propiedades que deben cumplirse siempre:

```js
Deno.test("B5: el array original no se modifica", () => {
  const before = characters.map((c) => c.name);
  sortByName(characters);
  assertEquals(characters.map((c) => c.name), before);
});
```

## 6. El ciclo rojo → verde (TDD)

El enfoque que seguimos en este proyecto, ejercicio a ejercicio:

1. **Escribe primero el test** con el resultado esperado del enunciado.
2. **Ejecútalo** (`deno test test/NN-*.test.js`): falla — **rojo**. Normal: la
   función aún no existe o no cumple lo esperado.
3. **Implementa la solución** en `src/NN-*.js`.
4. **Vuelve a ejecutar**: pasa — **verde**.
5. Repite con el siguiente caso o el reto extra.

El fallo en rojo es información, no un error tuyo: te dice exactamente qué falta.

## 7. Verificar el valor esperado antes de asertar

Si no estás seguro del resultado exacto, pídeselo al código antes de fijarlo en
el test:

```bash
deno eval 'import { allQuotes } from "./src/04-quotes.js"; import { characters } from "./src/data.js"; console.log(allQuotes(characters).length)'
```

Así descubres el valor real (en este proyecto, por ejemplo, la frase más larga es
de Juzo Megure, no de Conan) y lo pones como esperado en el test.

## 8. Funciones asíncronas y fixtures

**Async:** si el código devuelve una promesa, pasa un callback `async`:

```js
Deno.test("consulta asíncrona", async () => {
  const data = await fetchCharacters();
  assertEquals(data.length, 22);
});
```

**Fixtures:** además del dataset completo, prueba con datos pequeños que controlas
al 100 %:

```js
const tinyCast = [
  { name: "Conan", aliases: [], arcs: ["origin"] },
  { name: "Gin", aliases: [], arcs: ["origin"] },
];

Deno.test("A4: la última página puede ser corta", () => {
  const pages = [...paginate([1, 2, 3], 2)];
  assertEquals(pages[pages.length - 1], [3]);
});
```

## 9. Cosas que se rompen en silencio (y un test las atrapa)

- **Mutación de la entrada**: `sort` modifica el array en el sitio; sin una copia
  `[...arr]` corrompes los datos originales.
- **Comparaciones por referencia**: `array.includes(["a", 4])` nunca funciona;
  usa `some` o `assertEquals` con el array completo.
- **Orden inestable**: si el orden importa, asértalo explícitamente en vez de
  depender de la estabilidad del `sort`.

## 10. Recursos

- **Siguiente nivel:** el ciclo completo RED → GREEN → REFACTOR está en
  [`TDD.md`](./TDD.md), con un ejemplo paso a paso y cómo escribir un test primero.
- Documentación oficial del test runner: <https://docs.deno.com/runtime/fundamentals/testing/>
- Aserciones de `@std/assert`: <https://jsr.io/@std/assert>
- En este repo: `test/*.test.js` son ejemplos reales de cada uno de los puntos de esta guía.
