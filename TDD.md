# TDD — desarrollar escribiendo primero el test

Guía para resolver los ejercicios de este repo y los de fuera de él usando
**desarrollo guiado por tests**: primero escribís la prueba, después el código.
Complementa a `TESTING-CON-DENO.md` (que explica aserciones y el runner de Deno);
aquí está el método completo para no improvisar.

## 1. La idea en una frase

No escribís código "a ver qué sale": primero defines un **comportamiento esperado**
con un test, lo ves **fallar**, y después escribes **el mínimo** de código para
que pase. El test te dice cuándo terminaste.

## 2. El ciclo RED → GREEN → REFACTOR

### RED — el test sin código que lo cumpla

1. Escribís una prueba que describe *un* comportamiento de la función
   (que todavía no existe o no lo cumple).
2. Ejecutás el test.
3. **Falla.** Ese fallo es información: te dice exactamente qué falta.

> Un fallo por "la función no existe o lanza un error" es un rojo válido. No es
> un error tuyo: es el punto de partida.

### GREEN — el mínimo de código para pasar

4. Implementás nada más que lo necesario para ese test.
5. Ejecutás de nuevo: **pasa**.

Regla: si el test pasa **sin** tocar código (por casualidad o por un error en el
test, p. ej. una aserción mal escrita), el test es inútil. Solo avanza si
primero lo viste en rojo.

### REFACTOR — limpiar con la red de seguridad

6. Con el test verde, mejorás el código: nombres claros, sin duplicación,
   sin salidas de más. Sin cambiar el comportamiento.
7. Ejecutás: sigue en verde. El test te protege de romper nada al limpiar.

```
┌─────┐   escribe un test que falla   ┌─────┐   código mínimo         ┌────────┐
│ RED │ ─────────────────────────────▶│ GREEN│ ──────────────────────▶│REFACTOR│
└─────┘                               └─────┘   limpieza con test     └────────┘
```
Cada comportamiento nuevo reinicia el ciclo. Así el test va **delante** del
código en pasos pequeños.

## 3. Las tres leyes (Robert C. Martin)

1. **No** escribas código de producción sin un test que esté fallando.
2. **No** escribas más de un test de lo necesario para fallar
   (y que el fallo sea de uno en uno).
3. **No** escribas más código del necesario para que pase el test que falla.

Consecuencia práctica: pasos diminutos, cada uno verificado.

## 4. Ejemplo completo: reto `04-active-names`

Enunciado (en `retos/04-active-names.js`): devolver los nombres de los
personajes con `status === "active"`. El test ya existe en
`test/retos/04-active-names.test.js` y la función es un stub que lanza:
`throw new Error("TODO: implementar activeNames")`.

### RED — ejecutar el test que ya está en rojo

```bash
deno test test/retos/04-active-names.test.js
```

Salida (resumida):

```
R4: devuelve solo personajes activos ... FAILED
R4: todos los resultados tienen status active ... FAILED

error: Error: TODO: implementar activeNames
  throw new Error("TODO: implementar activeNames");
        ^
  at activeNames (retos/04-active-names.js:16:9)
FAILED | 0 passed | 2 failed
```

El rojo te da tres datos: **qué** falla (activeNames), **dónde** (retos/04:16)
y **por qué** (aún no está implementada).

### GREEN — el código mínimo

En `retos/04-active-names.js`, reemplazás el `throw`:

```js
export function activeNames(characters) {
  return characters.filter((c) => c.status === "active").map((c) => c.name);
}
```

```bash
deno test test/retos/04-active-names.test.js
# R4: devuelve solo personajes activos ... ok
# R4: todos los resultados tienen status active ... ok
# 2 passed
```

### REFACTOR — ¿qué se puede mejorar?

El test verde permite limpiar tranquilo. Por ejemplo extraer el filtro para
nombrar la intención:

```js
export function activeNames(characters) {
  const actives = characters.filter((c) => c.status === "active");
  return actives.map((c) => c.name);
}
```

Ejecutás de nuevo: sigue en verde. Si algo se rompe, el test te avisa.

> Comprobación previa a cualquier aserción: si dudás del valor esperado,
> preguntáselo a los datos con `deno eval` (ver `TESTING-CON-DENO.md` §7).
> Aquí: 22 personajes en total, 21 activos, "Akemi Miyano" no activa.

## 5. Cómo escribir un test NUEVO primero

Si el caso todavía no tiene test, lo escribís vos. Pasos:

1. **Entender el enunciado** y decidir *un* comportamiento a verificar.
2. **Abrir el archivo de test** de ese reto (`test/retos/NN-*.test.js`).
3. **Agregar un caso** nuevo con la pauta **Arrange–Act–Assert**:

```js
import { assertEquals } from "jsr:@std/assert";        // Arrange: preparar herramienta

Deno.test("R4: acepta un dataset vacío", () => {
  // Arrange: preparar la entrada
  const empty = [];

  // Act: ejecutar lo que se prueba
  const names = activeNames(empty);

  // Assert: verificar el resultado
  assertEquals(names, []);
});
```

4. **Ejecutarlo sin tocar la función**: debe quedar en **rojo**.
   (Si la función no existe aún, el error de `import` también es rojo.)
5. Recién ahí **implementar** y volver a ejecutar hasta el **verde**.

Casos a cubrir en cada reto:

| Tipo | Qué verifica | Ejemplo |
|---|---|---|
| **Caso feliz** | El ejemplo del enunciado | `activeNames(characters).length === 21` |
| **Caso límite** | Bordes y ausencias | dataset vacío → `[]`; sin coincidencias → `[]` |
| **Invariante** | Propiedades que siempre se cumplen | no muta `characters`; no mezcla roles |

## 6. F.I.R.S.T. — cómo se hace útil un test

- **F**ast: corre en milisegundos, no depende de la red ni de bases de datos.
- **I**solated: cada `Deno.test` no depende de otro (independencia total).
- **R**epeatable: da el mismo resultado siempre que lo corras.
- **S**elf-validating: pasa o falla solo, sin interpretación humana
  (la aserción lo decide).
- **T**imely: se escribe justo antes de la implementación (el ciclo RED primero).

## 7. Convenciones de nombres

- **Archivos**: `test/<mismo-nombre-que-src>.test.js` (espejo).
- **Tests**: describen *qué comportamiento* se espera, no cómo se hace.
  - `"R4: devuelve solo personajes activos"` ✅
  - `"R4: el filtrar debería iterar y devolver names"` ❌ (describe el cómo)
- Usa `--filter` para correr un caso en el ciclo:

```bash
deno test --filter "R4"                # todos los R4
deno task test:watch                   # reejeción automática al guardar
```

## 8. Checklist por reto

- [ ] Leo el JSDoc de `retos/NN-*.js` y el test de `test/retos/NN-*.test.js`.
- [ ] Ejecuto el test: confirmo que está en **rojo** (`deno test test/retos/NN-*.test.js`).
- [ ] Escribo mi caso nuevo (o dejo pasar el del repo) con Arrange–Act–Assert.
- [ ] Lo veo fallar por la razón esperada.
- [ ] Implemento el mínimo en `retos/NN-*.js`.
- [ ] Veo el **verde**: `deno task test:retos`.
- [ ] Refactorizo si hace falta, manteniendo el verde.
- [ ] Remato con `deno task check`.

## 9. Referencias

- **Kent Beck**, *Test-Driven Development: By Example* — el libro canónico del ciclo
  RED → GREEN → REFACTOR y de los pasos mínimos.
- **Robert C. Martin**, *The Three Laws of TDD* — reglas estrictas del "test primero"
  (blog *The Clean Code Blog*).
- **Martin Fowler**, *UnitTest* y *Test Pyramid* — qué es un test unitario y por qué
  no todo debería serlo (martinfowler.com).
- **Kent C. Dodds**, *Test Driven Development* (blog) — práctica didáctica de TDD en JS.
- **Roy Osherove**, *String Calculator Kata* y *Roman Numerals Kata* — ejercicios
  clásicos para entrenar el ciclo fuera de este repo.
- **Herramienta**: <https://docs.deno.com/runtime/fundamentals/testing/> y
  <https://jsr.io/@std/assert>.