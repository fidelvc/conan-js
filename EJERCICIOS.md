# Práctica de manipulación de datos en JavaScript — Detective Conan

> Generado con la skill `exercise-generator` · 14 de agosto de 2026
> 19 ejercicios · Niveles: Básico (6), Intermedio (6), Avanzado (6), Proyecto final (1)
> Lenguaje: **JavaScript (Node.js ≥ 14)** — sin dependencias externas

## Índice

- [Cómo ejecutar el código](#cómo-ejecutar-el-código)
- [El conjunto de datos](#el-conjunto-de-datos)
- [Nivel 1: Básico](#nivel-1-básico)
  - [B1. Búsqueda de personaje sin distinguir mayúsculas](#b1-búsqueda-de-personaje-sin-distinguir-mayúsculas)
  - [B2. Filtrar personajes por rol](#b2-filtrar-personajes-por-rol)
  - [B3. Contar personajes por afiliación](#b3-contar-personajes-por-afiliación)
  - [B4. Recopilar todas las frases de la serie](#b4-recopilar-todas-las-frases-de-la-serie)
  - [B5. Ordenar el elenco](#b5-ordenar-el-elenco)
  - [B6. Quién aparece en cada arco](#b6-quién-aparece-en-cada-arco)
- [Nivel 2: Intermedio](#nivel-2-intermedio)
  - [I1. Invertir el índice: agrupar personajes por arco](#i1-invertir-el-índice-agrupar-personajes-por-arco)
  - [I2. Consulta de relación entre dos personajes](#i2-consulta-de-relación-entre-dos-personajes)
  - [I3. Construir el grafo de relaciones](#i3-construir-el-grafo-de-relaciones)
  - [I4. Clasificar los personajes más conectados](#i4-clasificar-los-personajes-más-conectados)
  - [I5. Frecuencia de palabras en las frases de los personajes](#i5-frecuencia-de-palabras-en-las-frases-de-los-personajes)
  - [I6. Mini buscador](#i6-mini-buscador)
- [Nivel 3: Avanzado](#nivel-3-avanzado)
  - [A1. Camino más corto entre dos personajes (BFS)](#a1-camino-más-corto-entre-dos-personajes-bfs)
  - [A2. Grados de separación](#a2-grados-de-separación)
  - [A3. Relaciones mutuas frente a unidireccionales](#a3-relaciones-mutuas-frente-a-unidireccionales)
  - [A4. Catálogo paginado, buscable y ordenado (generadores)](#a4-catálogo-paginado-buscable-y-ordenado-generadores)
  - [A5. Validación y normalización de datos](#a5-validación-y-normalización-de-datos)
  - [A6. Autocompletado con un trie de prefijos](#a6-autocompletado-con-un-trie-de-prefijos)
- [Proyecto final: informe wiki completo](#proyecto-final-informe-wiki-completo)

---

## Cómo ejecutar el código

Cada solución es un script sencillo de Node.js. Puedes pegarla en el REPL de
`node` o guardarla en un archivo y ejecutarla:

```bash
node exercise.js
```

Las soluciones asumen que el **conjunto de datos** siguiente está disponible en
el mismo ámbito (`characters` y `arcs`). Copia el bloque de datos una sola vez
al principio de tu archivo y añade después el ejercicio en el que estés
trabajando.

---

## El conjunto de datos

Un conjunto de datos que describe al elenco principal de *Detective Conan*:
identidad, rol, historia, relaciones, frases célebres y los arcos
argumentales en los que aparece cada personaje.

```js
const arcs = [
  { id: "origin", name: "The Origin", range: "Ch. 1–12" },
  { id: "black-organization", name: "Black Organization", range: "Ongoing" },
  { id: "phantom-thief-kid", name: "Phantom Thief Kid", range: "Recurring" },
  { id: "haibara-scp", name: "Haibara & the SCP", range: "Ch. 176–280" },
  { id: "vermouth", name: "The Vermouth Arc", range: "Ch. 281–341" },
  { id: "bourbon", name: "The Bourbon Arc", range: "Ch. 599–824" },
  { id: "rum", name: "The Rum Arc", range: "Ch. 899–present" },
];

const characters = [
  {
    id: "conan-edogawa",
    name: "Conan Edogawa",
    aliases: ["Shinichi Kudo", "Jimmy Kudo"],
    role: "Protagonist",
    occupation: "Shrunken high-school detective",
    affiliation: "Mori Detective Agency",
    status: "active",
    age: 7,
    firstAppearance: "Chapter 1",
    history:
      "The prodigy high-school detective Shinichi Kudo was drugged with APTX 4869 by the Black Organization and shrank into a child's body. Now living under the alias Conan Edogawa with Ran and Kogoro Mouri, he keeps solving cases while hunting the syndicate that ruined his life.",
    relationships: [
      { name: "Ran Mouri", relation: "Childhood friend and love interest; he hides his identity from her" },
      { name: "Kogoro Mouri", relation: "Unwitting host; he solves cases behind 'Sleeping Kogoro'" },
      { name: "Hiroshi Agasa", relation: "Mentor and inventor of his gadgets" },
      { name: "Ai Haibara", relation: "Fellow shrunken victim and trusted ally" },
      { name: "Heiji Hattori", relation: "Rival detective and close friend who knows his secret" },
      { name: "Kaitou Kid", relation: "Rival phantom thief and occasional reluctant ally" },
      { name: "Gin", relation: "Arch-enemy who is hunting the boy he saw" },
      { name: "Shuichi Akai", relation: "FBI ally who collaborates against the Black Organization" },
      { name: "Tooru Amuro", relation: "Dangerous rival who knows his identity" },
      { name: "Vermouth", relation: "Enemy who privately protects him and Ran" },
      { name: "Sonoko Suzuki", relation: "Friend" },
      { name: "Yusaku Kudo", relation: "Father" },
      { name: "Juzo Megure", relation: "Police contact who trusts him" },
      { name: "Jodie Starling", relation: "FBI ally" },
    ],
    quotes: [
      "The truth is always just one.",
      "A detective who chases the truth can never be defeated by a single lie.",
      "Never give up until the very end; that is what being a detective is all about.",
    ],
    arcs: ["origin", "black-organization", "phantom-thief-kid", "haibara-scp", "vermouth", "bourbon", "rum"],
  },
  {
    id: "ran-mouri",
    name: "Ran Mouri",
    aliases: ["Rachel Moore"],
    role: "Main heroine",
    occupation: "Karate champion and high-school student",
    affiliation: "Mori Detective Agency",
    status: "active",
    age: 17,
    firstAppearance: "Chapter 1",
    history:
      "Shinichi's childhood friend and love interest. Strong-willed and skilled in karate, she lives with her father Kogoro and looks after Conan without suspecting he is really Shinichi.",
    relationships: [
      { name: "Conan Edogawa", relation: "Ward; she is unaware he is Shinichi" },
      { name: "Kogoro Mouri", relation: "Father" },
      { name: "Eri Kisaki", relation: "Mother" },
      { name: "Sonoko Suzuki", relation: "Best friend" },
      { name: "Heiji Hattori", relation: "Friend" },
      { name: "Kazuha Toyama", relation: "Friend" },
      { name: "Ai Haibara", relation: "Friend" },
    ],
    quotes: [
      "Wherever you are, I will always be waiting for you, Shinichi.",
      "Love is the one case I cannot figure out.",
    ],
    arcs: ["origin", "black-organization", "phantom-thief-kid", "haibara-scp", "vermouth", "bourbon"],
  },
  {
    id: "kogoro-mouri",
    name: "Kogoro Mouri",
    aliases: ["Richard Moore", "Sleeping Kogoro"],
    role: "Detective",
    occupation: "Private detective",
    affiliation: "Mori Detective Agency",
    status: "active",
    age: 38,
    firstAppearance: "Chapter 1",
    history:
      "Ran's father and a private detective known as the 'Sleeping Kogoro' because he appears to solve impossible cases in his sleep. The truth is that Conan knocks him out and uses his voice-changing bow tie to deliver the deduction.",
    relationships: [
      { name: "Ran Mouri", relation: "Daughter" },
      { name: "Eri Kisaki", relation: "Estranged wife" },
      { name: "Conan Edogawa", relation: "Unwitting assistant who solves his cases" },
      { name: "Juzo Megure", relation: "Police contact and old friend" },
      { name: "Tooru Amuro", relation: "Regular at his favorite café; observes him" },
    ],
    quotes: ["There is no crime in this town that escapes the great Mouri! (runs from a bullet)"],
    arcs: ["origin", "black-organization", "phantom-thief-kid", "bourbon"],
  },
  {
    id: "hiroshi-agasa",
    name: "Hiroshi Agasa",
    aliases: ["Professor Agasa"],
    role: "Ally and inventor",
    occupation: "Inventor",
    affiliation: "Mori Detective Agency",
    status: "active",
    age: 52,
    firstAppearance: "Chapter 1",
    history:
      "A brilliant inventor who was the first person to learn Conan's secret. He creates Conan's gadgets (voice-changing bow tie, power-enhancing sneakers, tracker glasses) and later becomes Haibara's legal guardian.",
    relationships: [
      { name: "Conan Edogawa", relation: "Protégé and inventor of his gadgets" },
      { name: "Ai Haibara", relation: "Guardian" },
      { name: "Ran Mouri", relation: "Friend" },
      { name: "Yusaku Kudo", relation: "Old friend" },
    ],
    quotes: ["Good deeds must be rewarded before bad ones multiply."],
    arcs: ["origin", "black-organization", "haibara-scp", "vermouth", "bourbon", "rum"],
  },
  {
    id: "ai-haibara",
    name: "Ai Haibara",
    aliases: ["Shiho Miyano", "Sherry"],
    role: "Deuteragonist",
    occupation: "Former Black Organization scientist",
    affiliation: "Ally",
    status: "active",
    age: 7,
    firstAppearance: "Chapter 176",
    history:
      "Born Shiho Miyano, she was the creator of APTX 4869. After her sister Akemi was killed by the organization she escaped, took the drug herself, and shrank into a child. She now lives with Agasa and helps Conan under the alias Ai Haibara.",
    relationships: [
      { name: "Conan Edogawa", relation: "Fellow shrunken victim and trusted ally" },
      { name: "Hiroshi Agasa", relation: "Guardian" },
      { name: "Akemi Miyano", relation: "Sister, deceased" },
      { name: "Gin", relation: "Enemy; he wants her dead" },
      { name: "Vermouth", relation: "Enemy; she despises her" },
      { name: "Shuichi Akai", relation: "Brother-in-law; Akemi's former lover" },
      { name: "Jodie Starling", relation: "FBI agent who has investigated her" },
    ],
    quotes: [
      "To protect someone means accepting the risk of being hurt yourself.",
      "Humans do not change; only the circumstances do.",
    ],
    arcs: ["black-organization", "haibara-scp", "vermouth", "bourbon", "rum"],
  },
  {
    id: "heiji-hattori",
    name: "Heiji Hattori",
    aliases: ["Harley Hartwell"],
    role: "Rival detective",
    occupation: "High-school detective",
    affiliation: "Independent Detective",
    status: "active",
    age: 17,
    firstAppearance: "Chapter 92",
    history:
      "A loud, passionate detective from Osaka who considers himself Shinichi's rival. He is one of the few people who learns Conan's secret and the two become fast friends and partners in cross-town cases.",
    relationships: [
      { name: "Conan Edogawa", relation: "Rival detective and close friend who knows his secret" },
      { name: "Kazuha Toyama", relation: "Childhood friend and love interest" },
      { name: "Ran Mouri", relation: "Friend" },
    ],
    quotes: ["A real detective solves his own case, even when it is his own."],
    arcs: ["origin", "black-organization", "vermouth"],
  },
  {
    id: "kazuha-toyama",
    name: "Kazuha Toyama",
    aliases: ["Kirsten Thomas"],
    role: "Supporting",
    occupation: "High-school student and aikido practitioner",
    affiliation: "Independent Detective",
    status: "active",
    age: 17,
    firstAppearance: "Chapter 92",
    history:
      "Heiji's childhood friend and self-appointed protector. She has been in love with him for years and routinely rescues him with her aikido, though she is famously unlucky with her lucky charms.",
    relationships: [
      { name: "Heiji Hattori", relation: "Childhood friend and love interest" },
      { name: "Ran Mouri", relation: "Friend" },
    ],
    quotes: ["My lucky charm only works when I am not carrying it."],
    arcs: ["origin", "vermouth"],
  },
  {
    id: "kaitou-kid",
    name: "Kaitou Kid",
    aliases: ["Kaito Kuroba", "Phantom Thief Kid"],
    role: "Phantom thief",
    occupation: "Master illusionist and thief",
    affiliation: "Phantom Thief",
    status: "active",
    age: 17,
    firstAppearance: "Chapter 156",
    history:
      "A flamboyant magician-thief who steals precious jewels under impossibly theatrical heists. Secretly the high-school magician Kaito Kuroba, he shares a tense rivalry with Conan that occasionally turns into mutual respect.",
    relationships: [
      { name: "Conan Edogawa", relation: "Rival who often foils his heists" },
    ],
    quotes: ["A magician never reveals his tricks."],
    arcs: ["phantom-thief-kid", "bourbon"],
  },
  {
    id: "juzo-megure",
    name: "Juzo Megure",
    aliases: ["Joseph Meguire"],
    role: "Police",
    occupation: "Division Chief Inspector",
    affiliation: "Tokyo Metropolitan Police",
    status: "active",
    age: 52,
    firstAppearance: "Chapter 1",
    history:
      "The veteran chief inspector of the Tokyo Metropolitan Police homicide division. He trusts Kogoro and Conan implicitly and is a recurring witness to the Sleeping Kogoro phenomenon.",
    relationships: [
      { name: "Conan Edogawa", relation: "Consultant he trusts" },
      { name: "Kogoro Mouri", relation: "Old friend and contact" },
      { name: "Miwako Sato", relation: "Subordinate" },
      { name: "Wataru Takagi", relation: "Subordinate" },
    ],
    quotes: ["I have seen many detectives, but none who puts the culprit to sleep before the deduction."],
    arcs: ["origin", "black-organization", "phantom-thief-kid", "bourbon"],
  },
  {
    id: "miwako-sato",
    name: "Miwako Sato",
    aliases: [],
    role: "Police",
    occupation: "Inspector",
    affiliation: "Tokyo Metropolitan Police",
    status: "active",
    age: 28,
    firstAppearance: "Chapter 75",
    history:
      "One of the strongest detectives in the Tokyo MPD. She is brave, skilled in hand-to-hand combat and the object of Takagi's long and awkward crush, which she quietly returns.",
    relationships: [
      { name: "Wataru Takagi", relation: "Love interest" },
      { name: "Juzo Megure", relation: "Superior" },
      { name: "Conan Edogawa", relation: "Trusts his deductions" },
    ],
    quotes: ["I never wear perfume when I might need to punch someone."],
    arcs: ["origin", "black-organization", "bourbon"],
  },
  {
    id: "wataru-takagi",
    name: "Wataru Takagi",
    aliases: [],
    role: "Police",
    occupation: "Inspector",
    affiliation: "Tokyo Metropolitan Police",
    status: "active",
    age: 26,
    firstAppearance: "Chapter 75",
    history:
      "A young, easily flustered inspector from the Tokyo MPD. His clumsy romantic pursuit of Sato is one of the series' long-running gags, and he frequently relies on Conan's hints to close cases.",
    relationships: [
      { name: "Miwako Sato", relation: "Love interest" },
      { name: "Juzo Megure", relation: "Superior" },
      { name: "Conan Edogawa", relation: "Trusts his deductions" },
    ],
    quotes: ["My notes are a mess, but my heart is in the right place."],
    arcs: ["origin", "black-organization", "bourbon"],
  },
  {
    id: "shuichi-akai",
    name: "Shuichi Akai",
    aliases: ["Subaru Okiya", "Rye"],
    role: "FBI agent",
    occupation: "FBI special agent",
    affiliation: "FBI",
    status: "active",
    age: 32,
    firstAppearance: "Chapter 287",
    history:
      "A cold, brilliant FBI agent who infiltrated the Black Organization under the codename Rye. He once dated Akemi Miyano, who was killed by the organization, and faked his own death to hunt them from the shadows under the alias Subaru Okiya.",
    relationships: [
      { name: "Conan Edogawa", relation: "FBI ally and chess partner" },
      { name: "Gin", relation: "Arch-rival" },
      { name: "Akemi Miyano", relation: "Former lover, deceased" },
      { name: "Vermouth", relation: "Enemy who knows his past" },
      { name: "Jodie Starling", relation: "FBI colleague" },
      { name: "Hidemi Hondou", relation: "CIA asset he coordinates with" },
      { name: "Tooru Amuro", relation: "Bitter rival; Bourbon" },
    ],
    quotes: ["Fear is what makes a shot miss by an inch."],
    arcs: ["black-organization", "vermouth", "bourbon"],
  },
  {
    id: "jodie-starling",
    name: "Jodie Starling",
    aliases: [],
    role: "FBI agent",
    occupation: "FBI special agent",
    affiliation: "FBI",
    status: "active",
    age: 29,
    firstAppearance: "Chapter 259",
    history:
      "An FBI agent whose family was killed by Vermouth, which drove her to hunt the Black Organization. She poses as Conan's English teacher while investigating and works closely with Akai.",
    relationships: [
      { name: "Shuichi Akai", relation: "FBI colleague" },
      { name: "Conan Edogawa", relation: "FBI ally" },
      { name: "Vermouth", relation: "Enemy who murdered her family" },
      { name: "Ai Haibara", relation: "Subject of an old FBI investigation" },
    ],
    quotes: ["I joined the FBI to end a vendetta, and I will finish it."],
    arcs: ["vermouth", "bourbon"],
  },
  {
    id: "akemi-miyano",
    name: "Akemi Miyano",
    aliases: ["Sherry's sister"],
    role: "Black Organization (former member)",
    occupation: "Heiress of the Miyano laboratory",
    affiliation: "Black Organization",
    status: "deceased",
    age: 20,
    firstAppearance: "Chapter 181",
    history:
      "Shiho Miyano's older sister and the person who kept her going inside the organization. Her attempt to leave the Black Organization ended in her murder by Gin, the event that pushed Shiho to escape.",
    relationships: [
      { name: "Ai Haibara", relation: "Sister" },
      { name: "Shuichi Akai", relation: "Former lover" },
      { name: "Gin", relation: "Killed her" },
    ],
    quotes: ["No matter what happens, Shiho, always follow your heart."],
    arcs: ["black-organization"],
  },
  {
    id: "vermouth",
    name: "Vermouth",
    aliases: ["Chris Vineyard", "Sharon Vineyard"],
    role: "Black Organization",
    occupation: "Oscar-winning actress",
    affiliation: "Black Organization",
    status: "active",
    age: 29,
    firstAppearance: "Chapter 259",
    history:
      "A famous actress and one of the most dangerous members of the Black Organization. Capable of perfect disguises, she privately owes Shinichi and Ran a debt from New York and protects them even while hunting Sherry and the other enemies of the syndicate.",
    relationships: [
      { name: "Gin", relation: "Colleague" },
      { name: "Conan Edogawa", relation: "Enemy who secretly protects him" },
      { name: "Ran Mouri", relation: "Protects her; debt from New York" },
      { name: "Ai Haibara", relation: "Enemy; Sherry" },
      { name: "Shuichi Akai", relation: "Enemy" },
      { name: "Tooru Amuro", relation: "Black Organization colleague" },
      { name: "Jodie Starling", relation: "Enemy" },
      { name: "Yusaku Kudo", relation: "Knows her secret" },
    ],
    quotes: ["A secret makes a woman, woman."],
    arcs: ["black-organization", "vermouth", "bourbon", "rum"],
  },
  {
    id: "gin",
    name: "Gin",
    aliases: [],
    role: "Black Organization",
    occupation: "Top operative",
    affiliation: "Black Organization",
    status: "active",
    age: 32,
    firstAppearance: "Chapter 1",
    history:
      "The most feared operative of the Black Organization. Ruthless, precise and paranoid, he administered the APTX 4869 that shrank Shinichi, killed Akemi Miyano, and is still searching for the child who witnessed him.",
    relationships: [
      { name: "Vodka", relation: "Right-hand man" },
      { name: "Akemi Miyano", relation: "He murdered her" },
      { name: "Ai Haibara", relation: "Wants her dead; Sherry" },
      { name: "Conan Edogawa", relation: "Enemy; the boy who saw him" },
      { name: "Shuichi Akai", relation: "Arch-rival" },
      { name: "Vermouth", relation: "Colleague" },
      { name: "Tooru Amuro", relation: "Colleague" },
      { name: "Hidemi Hondou", relation: "Colleague he suspects" },
    ],
    quotes: ["I decide who lives and who dies, and I am very decisive."],
    arcs: ["black-organization", "vermouth", "bourbon", "rum"],
  },
  {
    id: "vodka",
    name: "Vodka",
    aliases: [],
    role: "Black Organization",
    occupation: "Enforcer",
    affiliation: "Black Organization",
    status: "active",
    age: 30,
    firstAppearance: "Chapter 1",
    history:
      "Gin's loyal partner, more muscle than brains. He was present the night Shinichi was drugged, and he records everything Gin tells him in his phone.",
    relationships: [
      { name: "Gin", relation: "Boss and partner" },
    ],
    quotes: ["I text myself Gin's orders so I never forget them."],
    arcs: ["black-organization", "bourbon"],
  },
  {
    id: "tooru-amuro",
    name: "Tooru Amuro",
    aliases: ["Rei Furuya", "Bourbon", "Zero"],
    role: "Black Organization (undercover)",
    occupation: "Café Poirot waiter and private eye",
    affiliation: "Black Organization",
    status: "active",
    age: 29,
    firstAppearance: "Chapter 622",
    history:
      "A triple agent: waiter at Café Poirot, private detective, and in truth a Public Security Bureau agent working inside the Black Organization under the codename Bourbon. He knows Conan's identity and deeply distrusts Akai.",
    relationships: [
      { name: "Conan Edogawa", relation: "Knows his identity; uneasy ally" },
      { name: "Gin", relation: "Black Organization colleague (undercover)" },
      { name: "Vermouth", relation: "Black Organization colleague" },
      { name: "Shuichi Akai", relation: "Bitter rival" },
      { name: "Kogoro Mouri", relation: "Observes him at Café Poirot" },
    ],
    quotes: ["A waiter sees more faces than any detective ever will."],
    arcs: ["bourbon", "rum"],
  },
  {
    id: "hidemi-hondou",
    name: "Hidemi Hondou",
    aliases: ["Rena Mizunashi", "Kir"],
    role: "Black Organization (CIA undercover)",
    occupation: "News anchor",
    affiliation: "Black Organization",
    status: "active",
    age: 27,
    firstAppearance: "Chapter 499",
    history:
      "A CIA operative embedded in the Black Organization under the codename Kir, working as a news anchor as cover. After the organization killed her father, she cooperates with Akai and the FBI to feed intel back.",
    relationships: [
      { name: "Shuichi Akai", relation: "CIA asset he coordinates with" },
      { name: "Gin", relation: "Colleague who suspects her" },
    ],
    quotes: ["The truth a reporter does not tell is a lie she lives with."],
    arcs: ["black-organization", "bourbon"],
  },
  {
    id: "sonoko-suzuki",
    name: "Sonoko Suzuki",
    aliases: [],
    role: "Supporting",
    occupation: "Heiress of the Suzuki conglomerate",
    affiliation: "Suzuki Conglomerate",
    status: "active",
    age: 17,
    firstAppearance: "Chapter 1",
    history:
      "Ran's best friend, a cheerful and dramatic heiress who is perpetually unlucky in love and perpetually fascinated by Kaitou Kid. She treats Conan like a little brother.",
    relationships: [
      { name: "Ran Mouri", relation: "Best friend" },
      { name: "Conan Edogawa", relation: "Friend" },
      { name: "Kaitou Kid", relation: "Infatuated with him (one-sided)" },
    ],
    quotes: ["Boys are just a passing fad; gems are forever!"],
    arcs: ["origin", "phantom-thief-kid", "vermouth"],
  },
  {
    id: "eri-kisaki",
    name: "Eri Kisaki",
    aliases: [],
    role: "Supporting",
    occupation: "Defense attorney",
    affiliation: "Kisaki Law Firm",
    status: "active",
    age: 37,
    firstAppearance: "Chapter 83",
    history:
      "Ran's mother, a feared 'Queen of Defense' attorney who has never lost a case. She has been separated from Kogoro for years, though their lingering feelings surface whenever they are forced together.",
    relationships: [
      { name: "Kogoro Mouri", relation: "Estranged husband" },
      { name: "Ran Mouri", relation: "Daughter" },
    ],
    quotes: ["I win every case except the one against my own stubbornness."],
    arcs: ["origin"],
  },
  {
    id: "yusaku-kudo",
    name: "Yusaku Kudo",
    aliases: [],
    role: "Supporting",
    occupation: "Mystery novelist",
    affiliation: "Kudo Family",
    status: "active",
    age: 42,
    firstAppearance: "Chapter 49",
    history:
      "Shinichi's father and a legendary mystery novelist. One of the few people who knows the full truth about Conan, he helps his son from abroad with the Black Organization cases, including the puzzle of Vermouth's identity.",
    relationships: [
      { name: "Conan Edogawa", relation: "Son; knows his secret" },
      { name: "Hiroshi Agasa", relation: "Old friend" },
      { name: "Vermouth", relation: "Knows her secret" },
    ],
    quotes: ["A good story is a puzzle the reader wants to fall into."],
    arcs: ["origin", "vermouth", "bourbon"],
  },
];
```

---

# Nivel 1: Básico

## B1. Búsqueda de personaje sin distinguir mayúsculas

- **Descripción:** Escribe una función que reciba el conjunto de datos y un
  nombre (en cualquier combinación de mayúsculas/minúsculas, con o sin espacios
  alrededor) y devuelva el objeto del personaje que coincide exactamente. Si no
  hay ninguna coincidencia, devuelve un mensaje amigable.
- **Tipo de ejercicio / algoritmo:** Búsqueda lineal sobre un array;
  normalización de entrada (`trim()` + `toLowerCase()`).
- **Requisitos:** Compara solo con `name`. No modifiques el conjunto de datos.
- **Ejemplo:**

```text
findCharacter(characters, "  KOGORO MOURI ")
→ { id: "kogoro-mouri", name: "Kogoro Mouri", ... }
```

- **Solución:**

<details>
<summary>Ver solución</summary>

```js
function findCharacter(characters, query) {
  const needle = query.trim().toLowerCase();

  const hit = characters.find((c) => c.name.toLowerCase() === needle);

  return hit ?? `No character found for "${query.trim()}".`;
}
```

- **Explicación:** `trim()` elimina los espacios y `toLowerCase()` hace que la
  búsqueda no distinga mayúsculas. `Array.prototype.find` devuelve el primer
  objeto que cumple el predicado, o `undefined`. El operador de fusión nula `??`
  nos da el mensaje de respaldo amigable.

</details>

- **Buenas prácticas:**
  - Normaliza siempre la entrada del usuario antes de comparar (`trim()`, `toLowerCase()`).
  - Prefiere `find` frente a un bucle `for` manual para consultas de "primera coincidencia".
  - Devuelve `null` o un valor claramente tipado desde las funciones de datos; deja las cadenas de presentación en el punto de llamada.
  - Nunca modifiques el array original.
- **Reto extra:** Amplía la función para que también busque en `aliases`,
  devolviendo todos los personajes cuyo nombre **o** alias *contenga* la
  consulta (`includes`), no solo una coincidencia exacta.

<details>
<summary>Ver solución del reto extra</summary>

```js
function findByAnyName(characters, query) {
  const needle = query.trim().toLowerCase();
  return characters.filter((c) =>
    [c.name, ...c.aliases].some((n) => n.toLowerCase().includes(needle)),
  );
}
```

</details>

---

## B2. Filtrar personajes por rol

- **Descripción:** Devuelve una lista compacta de personajes cuyo `role`
  contenga una palabra clave dada. Por ejemplo, `"police"` debe devolver todos
  los oficiales y `"fbi"` a los agentes del FBI.
- **Tipo de ejercicio / algoritmo:** Filtrado de arrays con `filter()` +
  proyección con `map()`.
- **Requisitos:** Coincidencia de palabra clave sin distinguir mayúsculas.
  Devuelve un array nuevo de objetos `{ name, role, affiliation }`. No alteres
  la entrada.
- **Ejemplo:**

```text
charactersByRole(characters, "police")
→ [
    { name: "Juzo Megure",   role: "Police", affiliation: "Tokyo Metropolitan Police" },
    { name: "Miwako Sato",   role: "Police", affiliation: "Tokyo Metropolitan Police" },
    { name: "Wataru Takagi", role: "Police", affiliation: "Tokyo Metropolitan Police" },
  ]
```

- **Solución:**

<details>
<summary>Ver solución</summary>

```js
function charactersByRole(characters, role) {
  const needle = role.trim().toLowerCase();

  return characters
    .filter((c) => c.role.toLowerCase().includes(needle))
    .map((c) => ({ name: c.name, role: c.role, affiliation: c.affiliation }));
}
```

- **Explicación:** `filter` conserva solo los objetos cuyo rol contiene la
  palabra clave; `map` transforma después cada resultado en un objeto ligero y
  específico (un DTO). Los dos pasos se leen como un pequeño pipeline.

</details>

- **Buenas prácticas:**
  - Separa "qué conservar" (`filter`) de "qué mostrar" (`map`) para que el pipeline siga siendo componible.
  - Devuelve objetos proyectados en lugar de exponer los registros completos a la interfaz.
  - Normaliza la palabra clave una sola vez, antes del bucle.
- **Reto extra:** Añade un segundo argumento opcional `exact` que, cuando sea
  `true`, exija una coincidencia exacta (sin distinguir mayúsculas) del rol en
  lugar de una subcadena.

---

## B3. Contar personajes por afiliación

- **Descripción:** Construye un objeto que cuente cuántos personajes pertenecen
  a cada `affiliation` y también cuántos están `active` frente a `deceased`.
  Devuelve ambos recuentos y muestra las afiliaciones ordenadas de mayor a menor
  población.
- **Tipo de ejercicio / algoritmo:** Histograma de frecuencias con `reduce()`;
  ordenación de una vista `Object.entries()`.
- **Requisitos:** Escribe un único helper genérico `countBy(dataset, key)` y
  reutilízalo. No fijes las claves.
- **Ejemplo:**

```text
countBy(characters, "affiliation")
→ {
    "Black Organization": 6,
    "Mori Detective Agency": 4,
    "Tokyo Metropolitan Police": 3,
    "FBI": 2,
    ...
  }
```

- **Solución:**

<details>
<summary>Ver solución</summary>

```js
function countBy(dataset, key) {
  return dataset.reduce((counts, item) => {
    const value = item[key];
    counts[value] = (counts[value] ?? 0) + 1;
    return counts;
  }, {});
}

function printSorted(counts) {
  Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .forEach(([label, n]) => console.log(`${label}: ${n}`));
}

const byAffiliation = countBy(characters, "affiliation");
const byStatus = countBy(characters, "status");

printSorted(byAffiliation);
console.log("---");
printSorted(byStatus);
```

- **Explicación:** `reduce` arrastra un acumulador `counts`: por cada elemento
  lee `item[key]`, inicializa el contador con `?? 0` y lo incrementa. El helper
  genérico funciona con cualquier campo de tipo cadena. `Object.entries`
  convierte el objeto en pares `[key, count]` para poder ordenarlos por valor.

</details>

- **Buenas prácticas:**
  - Un `countBy` genérico es más reutilizable que una función específica "contar afiliaciones".
  - Usa `?? 0` (fusión nula) para inicializar contadores; evita `||`, que también trata `0` como falsy.
  - En JS los objetos conservan el orden de inserción para claves de cadena — ordena *explícitamente* cuando el orden importe.
- **Reto extra:** Devuelve el recuento de `deceased` como porcentaje del total
  del elenco, formateado a un decimal.

---

## B4. Recopilar todas las frases de la serie

- **Descripción:** Aplana todas las frases de todos los personajes en una única
  lista en la que cada entrada sea `{ character, quote }`. Después informa de
  cuántas frases aporta cada personaje y del total.
- **Tipo de ejercicio / algoritmo:** Aplanado de arrays anidados (`flatMap()`);
  agrupación con `map()` + `Object.fromEntries`.
- **Requisitos:** Conserva el orden original de los personajes. No modifiques el
  conjunto de datos.
- **Ejemplo:**

```text
allQuotes[0]
→ { character: "Conan Edogawa", quote: "The truth is always just one." }

Total quotes: 26
```

- **Solución:**

<details>
<summary>Ver solución</summary>

```js
const allQuotes = characters.flatMap((c) =>
  c.quotes.map((q) => ({ character: c.name, quote: q })),
);

const quotesPerCharacter = Object.fromEntries(
  characters.map((c) => [c.name, c.quotes.length]),
);

const total = allQuotes.length;

console.log(`Total quotes: ${total}`);
console.log(quotesPerCharacter);
```

- **Explicación:** `flatMap` transforma cada personaje en un array de objetos de
  frases y después aplana un nivel, de modo que el resultado es un único array
  plano. `Object.fromEntries` convierte los pares `[name, count]` producidos por
  `map` en un objeto.

</details>

- **Buenas prácticas:**
  - Prefiere `flatMap` sobre `map(...).flat()` — es una sola pasada y queda más claro.
  - Cuando los objetos intermedios solo existen para la agregación, constrúyelos dentro del callback.
  - Nombra los datos derivados (`allQuotes`) para que el pipeline sea autodocumentado.
- **Reto extra:** Filtra las frases de menos de 25 caracteres y muestra después
  la frase más larga de toda la serie.

<details>
<summary>Ver solución del reto extra</summary>

```js
const longest = allQuotes.reduce((best, q) =>
  q.quote.length > best.quote.length ? q : best,
);
```

</details>

---

## B5. Ordenar el elenco

- **Descripción:** Ordena los personajes (a) alfabéticamente por nombre y
  (b) por número de arcos en los que aparecen, primero los que más tienen.
  Cuando los recuentos de arcos empaten, deshaz el empate alfabéticamente.
- **Tipo de ejercicio / algoritmo:** Ordenación por comparación con
  `Array.prototype.sort` y un comparador de dos claves.
- **Requisitos:** El array original `characters` no debe cambiar.
- **Ejemplo:**

```text
By name, first 3:
  Ai Haibara, Akemi Miyano, Conan Edogawa

By arcs, first 3:
  Conan Edogawa (7 arcs), Hiroshi Agasa (6 arcs), Ran Mouri (6 arcs)
```

- **Solución:**

<details>
<summary>Ver solución</summary>

```js
const byName = [...characters].sort((a, b) => a.name.localeCompare(b.name));

const byArcs = [...characters].sort(
  (a, b) => b.arcs.length - a.arcs.length || a.name.localeCompare(b.name),
);

console.log("By name:", byName.slice(0, 3).map((c) => c.name));
console.log(
  "By arcs:",
  byArcs.slice(0, 3).map((c) => `${c.name} (${c.arcs.length} arcs)`),
);
```

- **Explicación:** La expansión `[...characters]` copia primero el array, de modo
  que `sort` (que muta en el sitio) no puede tocar el original. `localeCompare`
  ofrece un orden alfabético según la configuración regional. En el segundo
  comparador, si la diferencia es `0`, se cae a la comparación por nombre — un
  desempate estándar.

</details>

- **Buenas prácticas:**
  - Copia siempre antes de ordenar cuando debas conservar el original.
  - Escribe comparadores que devuelvan un **número**, no un booleano.
  - Usa `localeCompare` para nombres legibles por humanos (gestiona acentos y mayúsculas).
  - Prefiere lógica de desempate explícita a depender solo de la estabilidad de `sort`.
- **Reto extra:** Añade una tercera clave: cuando nombre y número de arcos
  empaten, ordena por `age` ascendente.

---

## B6. Quién aparece en cada arco

- **Descripción:** Dado un id de arco, devuelve la lista de nombres de
  personajes que aparecen en él. Después, usando los metadatos de `arcs`,
  produce un resumen del tamaño del elenco por arco, ordenado por tamaño.
- **Tipo de ejercicio / algoritmo:** Filtrado con `includes()`; construcción de
  una tabla de consulta; ordenación.
- **Requisitos:** Usa el **id** del arco para las consultas y el **nombre** del
  arco para la presentación.
- **Ejemplo:**

```text
castForArc(characters, "vermouth")
→ ["Conan Edogawa", "Ai Haibara", "Vermouth", ...]

Cast sizes (top 3):
  The Bourbon Arc: 17
  Black Organization: 15
  The Origin: 12
```

- **Solución:**

<details>
<summary>Ver solución</summary>

```js
function castForArc(characters, arcId) {
  return characters
    .filter((c) => c.arcs.includes(arcId))
    .map((c) => c.name);
}

function castSizes(characters, arcs) {
  return arcs
    .map((a) => ({ arc: a.name, size: castForArc(characters, a.id).length }))
    .sort((x, y) => y.size - x.size);
}

console.log("Vermouth arc:", castForArc(characters, "vermouth"));
console.log("---");
castSizes(characters, arcs).forEach(({ arc, size }) =>
  console.log(`${arc}: ${size}`),
);
```

- **Explicación:** `includes` responde a "¿tiene este personaje ese arco?" y
  `filter` conserva solo los que lo tienen. Los tamaños de elenco se calculan
  reutilizando `castForArc` y contando el resultado, y luego se ordenan de forma
  descendente.

</details>

- **Buenas prácticas:**
  - Mantén los ids como clave de máquina y los nombres como clave humana; traduce en el borde.
  - Reutiliza helpers en lugar de duplicar la lógica de filtrado.
  - Desestructura (`{ arc, size }`) para que los bucles sean legibles.
- **Reto extra:** Enumera los personajes que aparecen en *todos* los arcos de
  los metadatos (pista: compara `arcs.length` con el tamaño de `c.arcs`).

---

# Nivel 2: Intermedio

## I1. Invertir el índice: agrupar personajes por arco

- **Descripción:** Construye un índice invertido: un objeto con los ids de arco
  como claves y arrays de nombres de personajes como valores, precargado a
  partir de los metadatos de `arcs` para que todo arco aparezca incluso si está
  vacío.
- **Tipo de ejercicio / algoritmo:** Indexación / índice invertido; agrupación
  con un bucle `for...of`.
- **Requisitos:** Los siete arcos deben estar presentes como claves. Los nombres
  deben aparecer en el orden del array `characters`.
- **Ejemplo:**

```text
indexByArc(characters, arcs)["phantom-thief-kid"]
→ ["Conan Edogawa", "Ran Mouri", "Kogoro Mouri", "Kaitou Kid", "Juzo Megure", "Sonoko Suzuki"]
```

- **Solución:**

<details>
<summary>Ver solución</summary>

```js
function indexByArc(characters, arcs) {
  const index = Object.fromEntries(arcs.map((a) => [a.id, []]));

  for (const c of characters) {
    for (const arcId of c.arcs) {
      index[arcId]?.push(c.name);
    }
  }

  return index;
}

const cast = indexByArc(characters, arcs);
for (const arc of arcs) {
  console.log(`${arc.name} (${cast[arc.id].length}): ${cast[arc.id].join(", ")}`);
}
```

- **Explicación:** `Object.fromEntries(arcs.map(...))` inicializa el objeto con
  todos los ids de arco como arrays vacíos — eso garantiza que los arcos vacíos
  aparezcan. El bucle anidado añade después cada nombre de personaje a todos los
  arcos a los que pertenece. El encadenamiento opcional `?.` protege contra un id
  de los datos que no esté en los metadatos.

</details>

- **Buenas prácticas:**
  - Precarga las estructuras de agregación para que los datos ausentes sean visibles, no ocultos.
  - `Object.fromEntries` + `map` es una forma concisa de construir una tabla de consulta.
  - El encadenamiento opcional (`?.`) documenta "esta clave puede existir o no" sin un `if` verboso.
- **Reto extra:** Añade una clave `characters` a cada entrada de arco que guarde
  referencias completas a los personajes en lugar de solo nombres.

---

## I2. Consulta de relación entre dos personajes

- **Descripción:** Dados dos objetos de personaje, busca la etiqueta de relación
  que uno declara hacia el otro. Como las relaciones en los datos las declara un
  solo lado, soporta también la dirección inversa y devuelve un mensaje claro
  cuando no exista vínculo directo.
- **Tipo de ejercicio / algoritmo:** Búsqueda por clave dentro de un array
  anidado; normalización para consultas bidireccionales.
- **Requisitos:** Comparación de nombres sin distinguir mayúsculas. Nunca asumas
  que la relación se declara de forma simétrica.
- **Ejemplo:**

```text
getRelation(conan, gin)
→ "Arch-enemy who is hunting the boy he saw"

relationBetween(conan, gin)
→ "Conan Edogawa considers Gin his 'Arch-enemy who is hunting the boy he saw'."

relationBetween(kazuha, gin)
→ "No direct relationship found between Kazuha Toyama and Gin."
```

- **Solución:**

<details>
<summary>Ver solución</summary>

```js
function findDeclared(from, toName) {
  const needle = toName.toLowerCase();
  return from.relationships.find((r) => r.name.toLowerCase() === needle);
}

function relationBetween(from, to) {
  const declared = findDeclared(from, to.name) ?? findDeclared(to, from.name);

  if (!declared) {
    return `No direct relationship found between ${from.name} and ${to.name}.`;
  }

  const [owner, label] = findDeclared(from, to.name)
    ? [from.name, findDeclared(from, to.name).relation]
    : [to.name, findDeclared(to, from.name).relation];

  return `${owner} considers ${from.name === owner ? to.name : from.name} their '${label}'.`;
}
```

- **Explicación:** `findDeclared` normaliza el nombre y busca en el array
  anidado de relaciones. La cadena con `??` prueba primero la dirección directa
  y, si no hay resultado, cae a la inversa. El bloque final resuelve quién
  declaró la etiqueta para que el mensaje se lea de forma natural en cualquier
  dirección.

</details>

- **Buenas prácticas:**
  - Extrae helpers pequeños (`findDeclared`) en lugar de repetir las búsquedas.
  - Modela las relaciones como aristas de un solo sentido; resuelve la bidireccionalidad en el momento de leer.
  - Escribe cadenas orientadas al usuario sin ambigüedad sobre la dirección.
- **Reto extra:** Devuelve *ambas* etiquetas declaradas cuando la relación sea
  mutua, p. ej. para Conan y Haibara.

---

## I3. Construir el grafo de relaciones

- **Descripción:** Convierte el conjunto de datos en un grafo. Produce (a) un
  grafo **dirigido** en el que cada personaje apunta a un `Map` de
  `neighbor → relation label`, y (b) un conjunto de adyacencia **no dirigido**
  que los ejercicios posteriores usarán para encontrar caminos.
- **Tipo de ejercicio / algoritmo:** Modelado de grafos; lista de adyacencia con
  `Map` y `Set`.
- **Requisitos:** Todos los nodos del grafo deben ser alcanzables; los vecinos
  que no estén presentes en el elenco deben añadirse igualmente para no perder
  datos en silencio.
- **Ejemplo:**

```js
const directed = buildDirectedGraph(characters);
directed.get("Kaitou Kid")   // Map { "Conan Edogawa" => "Rival who often foils his heists" }
const undirected = undirectedAdjacency(characters);
undirected.get("Gin")        // Set { "Vodka", "Akemi Miyano", ... }
```

- **Solución:**

<details>
<summary>Ver solución</summary>

```js
function buildDirectedGraph(characters) {
  const graph = new Map();

  for (const c of characters) {
    const edges = new Map();
    for (const r of c.relationships) edges.set(r.name, r.relation);
    graph.set(c.name, edges);
  }

  return graph;
}

function undirectedAdjacency(characters) {
  const adj = new Map();

  for (const c of characters) {
    if (!adj.has(c.name)) adj.set(c.name, new Set());
    for (const r of c.relationships) {
      adj.get(c.name).add(r.name);
      if (!adj.has(r.name)) adj.set(r.name, new Set());
      adj.get(r.name).add(c.name);
    }
  }

  return adj;
}
```

- **Explicación:** El grafo dirigido conserva la **etiqueta** de la relación
  (`Map`, claves únicas). La versión no dirigida descarta las etiquetas en favor
  de `Set`s simétricos, añadiendo la arista inversa por cada relación declarada
  para que el recorrido no dependa de quién declaró qué.

</details>

- **Buenas prácticas:**
  - Elige el contenedor según la consulta: `Map` para acceder a etiquetas, `Set` para pertenencia/deduplicación.
  - Mantén la construcción del grafo pura — mismos datos de entrada, grafo idéntico a la salida.
  - Documenta la orientación (dirigido vs. no dirigido) en el nombre de la función.
- **Reto extra:** Escribe `reverseEdges(directed)` que devuelva un grafo con
  todas las aristas invertidas, revelando los vínculos de un solo sentido no
  declarados.

---

## I4. Clasificar los personajes más conectados

- **Descripción:** Clasifica a los personajes por cuántas relaciones declaran,
  de mayor a menor, y devuelve los N primeros. Como los empates son probables,
  desempata por número de arcos.
- **Tipo de ejercicio / algoritmo:** Proyección + ordenación multi-clave +
  `slice`.
- **Requisitos:** Devuelve objetos ligeros `{ name, relationships, arcs }`.
- **Ejemplo:**

```text
Rank 1: Conan Edogawa     — 14 relationships
Rank 2: Vermouth          — 8 relationships
Rank 3: Gin               — 8 relationships
```

- **Solución:**

<details>
<summary>Ver solución</summary>

```js
function rankByConnections(characters, top = 5) {
  return characters
    .map((c) => ({
      name: c.name,
      relationships: c.relationships.length,
      arcs: c.arcs.length,
    }))
    .sort((a, b) => b.relationships - a.relationships || b.arcs - a.arcs)
    .slice(0, top);
}

rankByConnections(characters, 3).forEach((r, i) =>
  console.log(`Rank ${i + 1}: ${r.name.padEnd(16)} — ${r.relationships} relationships`),
);
```

- **Explicación:** `map` proyecta los campos que queremos, el comparador ordena
  por relaciones y luego por arcos, y `slice` limita la salida. `padEnd` alinea
  la salida en consola.

</details>

- **Buenas prácticas:**
  - Proyecta solo los campos que el consumidor necesita.
  - Los comparadores encadenados (`b - a || b - a`) se leen de izquierda a derecha como prioridad.
  - Da a los límites de `slice` un parámetro con nombre y un valor por defecto sensato.
- **Reto extra:** Añade una opción `weight` que también cuente las relaciones
  declaradas *hacia* un personaje (calcula el grado de entrada) y clasifique por
  la suma.

---

## I5. Frecuencia de palabras en las frases de los personajes

- **Descripción:** Tokeniza cada frase, pasa los tokens a minúsculas, elimina la
  puntuación básica, cuenta las apariciones y muestra las palabras más
  frecuentes. Esto revela el vocabulario temático de la serie.
- **Tipo de ejercicio / algoritmo:** Tokenización con regex; mapa de frecuencias;
  ordenación de entradas.
- **Requisitos:** Ignora las palabras de 2 letras o menos. No modifiques las
  frases.
- **Ejemplo:**

```text
Top words in quotes:
  the      : 14
  never    :  5
  are      :  4
  detective:  4
  who      :  4
  ...
```

- **Solución:**

<details>
<summary>Ver solución</summary>

```js
function topQuoteWords(characters, top = 10, minLength = 3) {
  const freq = new Map();

  for (const c of characters) {
    for (const quote of c.quotes) {
      const tokens = quote.toLowerCase().match(/[a-z']+/g) ?? [];

      for (const token of tokens) {
        if (token.length < minLength) continue;
        freq.set(token, (freq.get(token) ?? 0) + 1);
      }
    }
  }

  return [...freq.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, top);
}

for (const [word, count] of topQuoteWords(characters)) {
  console.log(`${word.padEnd(12)}: ${count}`);
}
```

- **Explicación:** `toLowerCase().match(/[a-z']+/g)` extrae las secuencias de
  letras (conservando los apóstrofos de las contracciones) e ignora la
  puntuación. Un `Map` cuenta los tokens; `?? 0` inicializa cada clave. Expandir
  `freq.entries()` produce pares `[word, count]`, ordenados por recuento y luego
  alfabéticamente.

</details>

- **Buenas prácticas:**
  - Mantén un `minLength` configurable en lugar de fijar una lista de stopwords.
  - `Map` supera a un objeto plano para contar cuando las claves son texto dinámico.
  - Ordena por frecuencia **y luego** lexicográficamente para obtener empates estables y legibles.
- **Reto extra:** Añade un parámetro `stopwords` (p. ej. `["the","and","for"]`)
  y exclúyelo de los resultados.

---

## I6. Mini buscador

- **Descripción:** Implementa una búsqueda ligera sobre el conjunto de datos.
  Dada una consulta, devuelve los personajes coincidentes ordenados por
  relevancia: las coincidencias en `name` puntúan más, y después `aliases`,
  `role`, `affiliation` y `history` puntúan de forma progresivamente menor.
- **Tipo de ejercicio / algoritmo:** Puntuación multi-campo; ordenación por
  puntuación calculada.
- **Requisitos:** Sin distinguir mayúsculas; toda coincidencia debe incluir un
  campo `score` y los datos completos del personaje.
- **Ejemplo:**

```text
search(characters, "sherry")
→ [
    { score: 50, name: "Ai Haibara", ... },      // alias match
    { score: 50, name: "Akemi Miyano", ... },    // alias match ("Sherry's sister")
    { score: 10, name: "Vermouth", ... },        // history mention
  ]
```

- **Solución:**

<details>
<summary>Ver solución</summary>

```js
const SCORES = {
  name: 100,
  aliases: 50,
  role: 30,
  affiliation: 20,
  history: 10,
};

function search(characters, query) {
  const q = query.trim().toLowerCase();
  const results = [];

  for (const c of characters) {
    let score = 0;
    if (c.name.toLowerCase().includes(q)) score += SCORES.name;
    if (c.aliases.some((a) => a.toLowerCase().includes(q))) score += SCORES.aliases;
    if (c.role.toLowerCase().includes(q)) score += SCORES.role;
    if (c.affiliation.toLowerCase().includes(q)) score += SCORES.affiliation;
    if (c.history.toLowerCase().includes(q)) score += SCORES.history;

    if (score > 0) results.push({ score, ...c });
  }

  return results.sort((a, b) => b.score - a.score);
}

search(characters, "organization").forEach(({ score, name }) =>
  console.log(`${score}\t${name}`),
);
```

- **Explicación:** Cada campo aporta un peso cuando contiene la consulta. La
  puntuación acumulada se adjunta a una copia superficial (`{ score, ...c }`) y
  el array se ordena de forma descendente. La ponderación es el modelo de
  relevancia más simple — sin dependencias.

</details>

- **Buenas prácticas:**
  - Mantén los pesos de puntuación en una constante con nombre para poder ajustarlos.
  - Adjunta metadatos (`score`) mediante expansión para no contaminar los objetos fuente.
  - Normaliza la consulta una vez y pasa los campos a minúsculas sobre la marcha por consistencia.
- **Reto extra:** Soporta consultas multi-palabra con semántica AND: cada palabra
  debe aparecer en al menos un campo, y la puntuación pasa a ser la suma de las
  puntuaciones de todas las palabras.

---

# Nivel 3: Avanzado

## A1. Camino más corto entre dos personajes (BFS)

- **Descripción:** Usando el grafo de relaciones no dirigido, encuentra la
  cadena más corta de personajes que une dos nombres dados, p. ej. de Gin a
  Kazuha Toyama. Devuelve el camino como array o `null` si no están conectados.
- **Tipo de ejercicio / algoritmo:** Búsqueda en anchura (BFS) sobre un grafo
  sin pesos con reconstrucción del camino mediante punteros al padre.
- **Requisitos:** Usa una cola; marca los nodos visitados; devuelve el primer
  camino completo encontrado.
- **Ejemplo:**

```text
shortestPath(adj, "Gin", "Kazuha Toyama")
→ ["Gin", "Conan Edogawa", "Ran Mouri", "Kazuha Toyama"]
  (length 4, i.e. 3 hops)
```

- **Solución:**

<details>
<summary>Ver solución</summary>

```js
function shortestPath(adjacency, start, goal) {
  if (!adjacency.has(start) || !adjacency.has(goal)) return null;
  if (start === goal) return [start];

  const queue = [start];
  const visited = new Set([start]);
  const parent = new Map([[start, null]]);

  while (queue.length > 0) {
    const node = queue.shift();

    for (const neighbor of adjacency.get(node) ?? []) {
      if (visited.has(neighbor)) continue;

      visited.add(neighbor);
      parent.set(neighbor, node);

      if (neighbor === goal) {
        const path = [];
        let cur = neighbor;
        while (cur !== null) {
          path.unshift(cur);
          cur = parent.get(cur);
        }
        return path;
      }

      queue.push(neighbor);
    }
  }

  return null;
}

const adj = undirectedAdjacency(characters);
console.log(shortestPath(adj, "Gin", "Kazuha Toyama"));
```

- **Explicación:** BFS explora los nodos en orden de distancia creciente, de modo
  que la primera vez que se alcanza `goal` el camino está garantizado que es el
  más corto. Cada nodo visitado registra su `parent`; una vez encontrado el
  objetivo se recorren los padres hacia atrás y se usa `unshift` para reconstruir
  el camino en orden directo. `Array.prototype.shift` es O(n) aquí — suficiente
  para un grafo pequeño, como se anota en buenas prácticas.

</details>

- **Buenas prácticas:**
  - BFS = cola + conjunto de visitados; la cola garantiza el orden en anchura.
  - Registra `parent` durante el recorrido; reconstruye el camino después de encontrar el objetivo.
  - Protege ambos extremos con `adjacency.has(...)` antes de recorrer.
  - Para grafos grandes usa una cola basada en punteros (o deque) en lugar de `shift()` para mantener la expansión en O(1) por nodo.
- **Reto extra:** Devuelve el **número de grados** (saltos) y el camino como una
  cadena tipo `Gin → Vermouth → Conan Edogawa`.

<details>
<summary>Ver solución del reto extra</summary>

```js
console.log(shortestPath(adj, "Gin", "Kazuha Toyama").join(" → "));
```

</details>

---

## A2. Grados de separación

- **Descripción:** Dado un personaje inicial y una profundidad máxima, enumera
  todos los personajes alcanzables dentro de esa profundidad, junto con la
  distancia exacta. Úsalo para responder "todo el mundo a 2 apretones de manos
  de Gin".
- **Tipo de ejercicio / algoritmo:** Recorrido por niveles (BFS con lista de
  frontera y contador de profundidad).
- **Requisitos:** Excluye al personaje inicial. Ordena los resultados por
  distancia y luego por nombre.
- **Ejemplo:**

```text
degreesOfSeparation(adj, "Gin", 2)
→ [
    { name: "Vodka",             distance: 1 },
    { name: "Akemi Miyano",      distance: 1 },
    { name: "Conan Edogawa",     distance: 1 },
    { name: "Shuichi Akai",      distance: 1 },
    { name: "Hidemi Hondou",     distance: 1 },
    { name: "Jodie Starling",    distance: 2 },
    ...
  ]
```

- **Solución:**

<details>
<summary>Ver solución</summary>

```js
function degreesOfSeparation(adjacency, start, maxDepth) {
  const results = [];
  const visited = new Set([start]);

  let frontier = [start];
  let depth = 0;

  while (frontier.length > 0 && depth < maxDepth) {
    const next = [];

    for (const node of frontier) {
      for (const neighbor of adjacency.get(node) ?? []) {
        if (visited.has(neighbor)) continue;
        visited.add(neighbor);
        results.push({ name: neighbor, distance: depth + 1 });
        next.push(neighbor);
      }
    }

    frontier = next;
    depth += 1;
  }

  return results.sort((a, b) => a.distance - b.distance || a.name.localeCompare(b.name));
}

console.table(degreesOfSeparation(adj, "Gin", 2));
```

- **Explicación:** El array `frontier` guarda todos los nodos de la profundidad
  actual. Cada bucle visita un nivel completo, registra cada vecino nuevo con
  `depth + 1` y construye la siguiente frontera. La condición exterior se detiene
  antes de superar `maxDepth`. `console.table` muestra el resultado de forma
  ordenada en Node.

</details>

- **Buenas prácticas:**
  - BFS por niveles calcula las distancias de forma natural; no hace falta un mapa de padres.
  - Intercambia la `frontier` entera en cada nivel en lugar de una única cola compartida.
  - Ordena para obtener una salida determinista y resultados repetibles.
- **Reto extra:** Añade un predicado `filter` (p. ej. mostrar solo personajes
  vivos) aplicado a los vecinos antes de añadirlos a la frontera.

---

## A3. Relaciones mutuas frente a unidireccionales

- **Descripción:** Analiza el grafo **dirigido** y clasifica cada par de
  personajes conectados como *mutuo* (ambos declaran una relación hacia el otro)
  o *unidireccional* (solo un lado la declara). La lista de unidireccionales es
  una gran forma de detectar vínculos no correspondidos u ocultos.
- **Tipo de ejercicio / algoritmo:** Análisis de pares sobre un grafo dirigido;
  clave canónica para evitar pares duplicados.
- **Requisitos:** Cada par debe informarse una sola vez, independientemente de la
  dirección.
- **Ejemplo:**

```text
Mutual pairs: 46
One-way pairs: 7
One-way example: { from: "Ran Mouri", to: "Ai Haibara" }
```

- **Solución:**

<details>
<summary>Ver solución</summary>

```js
function classifyRelationships(graph, characters) {
  const cast = new Set(characters.map((c) => c.name));
  const seen = new Set();
  const mutual = [];
  const oneWay = [];

  for (const [from, edges] of graph) {
    for (const to of edges.keys()) {
      if (!cast.has(to)) continue;

      const key = [from, to].sort().join("\u0000");
      if (seen.has(key)) continue;
      seen.add(key);

      if (graph.get(to)?.has(from)) {
        mutual.push({ from, to });
      } else {
        oneWay.push({ from, to });
      }
    }
  }

  return { mutual, oneWay, mutualCount: mutual.length, oneWayCount: oneWay.length };
}

const relationReport = classifyRelationships(buildDirectedGraph(characters), characters);
console.log(`Mutual pairs: ${relationReport.mutualCount}`);
console.log(`One-way pairs: ${relationReport.oneWayCount}`);
console.log("Example:", relationReport.oneWay[0]);
```

- **Explicación:** Recorremos el grafo dirigido. Por cada arista `from → to`, una
  clave canónica `sortedPair.join("\u0000")` deduplica el par sin orden. Si existe
  la arista inversa `to → from`, el par es mutuo; si no, unidireccional. El `?.`
  protege contra un vecino sin nodo en el grafo.

</details>

- **Buenas prácticas:**
  - Las claves canónicas (`sort().join(separator)`) hacen trivial y sin colisiones el manejo de pares sin dirección.
  - Separa la clasificación (función pura) del informe (consola).
  - Documenta que las aristas unidireccionales no son necesariamente "incorrectas" — modelan datos que solo declaró un lado.
- **Reto extra:** Por cada par unidireccional, muestra la etiqueta de relación
  declarada por el lado `from`.

---

## A4. Catálogo paginado, buscable y ordenado (generadores)

- **Descripción:** Construye un pipeline de paginación perezoso: filtra el elenco
  por un término de búsqueda (nombre, alias, rol, ocupación o afiliación),
  ordena por el campo elegido y produce los resultados en páginas. Los
  consumidores iteran por páginas sin construir en memoria toda la lista
  filtrada y ordenada de antemano.
- **Tipo de ejercicio / algoritmo:** Funciones generadoras; composición de
  funciones; iteración perezosa.
- **Requisitos:** Implementa `paginate` como generador. La ordenación no debe
  mutar el conjunto de datos fuente.
- **Ejemplo:**

```js
for (const page of paginatedCatalog(characters, { pageSize: 2, searchTerm: "organization" })) {
  console.log(page.map((c) => c.name).join(", "));
}
// → Ai Haibara, Akemi Miyano
// → Gin, Hidemi Hondou
// → Tooru Amuro, Vermouth
// → Vodka   ← last page may be short; the pipeline must handle it
```

- **Solución:**

<details>
<summary>Ver solución</summary>

```js
function* paginate(list, pageSize) {
  for (let i = 0; i < list.length; i += pageSize) {
    yield list.slice(i, i + pageSize);
  }
}

function paginatedCatalog(characters, { pageSize = 5, searchTerm = "", sortBy = "name" } = {}) {
  const q = searchTerm.trim().toLowerCase();

  const filtered = characters.filter((c) =>
    [c.name, ...c.aliases, c.role, c.occupation, c.affiliation].some((n) =>
      n.toLowerCase().includes(q),
    ),
  );

  const sorted = [...filtered].sort((a, b) => {
    const va = a[sortBy];
    const vb = b[sortBy];
    return typeof va === "number"
      ? vb - va
      : String(va).localeCompare(String(vb));
  });

  return paginate(sorted, pageSize);
}

for (const page of paginatedCatalog(characters, { pageSize: 2, searchTerm: "organization" })) {
  console.log(page.map((c) => c.name).join(", "));
}
```

- **Explicación:** `paginate` es un generador: cada `yield` entrega una porción
  del tamaño de página y la ejecución se pausa hasta el siguiente `next()`. La
  función de catálogo compone el pipeline — filtrar, luego ordenar sobre un array
  copiado (campos numéricos descendentes, cadenas alfabéticamente) — y por
  último envuelve el resultado en el generador perezoso.

</details>

- **Buenas prácticas:**
  - Los generadores difieren el trabajo hasta que se consume; ideales para paginación y flujos.
  - Copia siempre antes de ordenar dentro de un pipeline (`[...filtered]`).
  - Acepta opciones mediante un único objeto de opciones desestructurado con valores por defecto.
  - Distingue los campos numéricos de las cadenas en el comparador.
- **Reto extra:** Añade un helper `pageBy(character)` que devuelva el número de
  página que contiene un personaje dado, usando el mismo pipeline.

---

## A5. Validación y normalización de datos

- **Descripción:** Limpia y valida el conjunto de datos crudo antes del análisis.
  Detecta ids duplicados o ausentes, recorta espacios en aliases/frases/nombres
  de relaciones, deduplica aliases, descarta frases vacías e informa de toda
  violación de campo obligatorio. Devuelve tanto el conjunto limpio como la lista
  de problemas encontrados.
- **Tipo de ejercicio / algoritmo:** Limpieza de datos; programación defensiva;
  validación de esquema.
- **Requisitos:** Nunca mutes la entrada. Forma de salida:
  `{ characters, problems }`.
- **Ejemplo:**

```text
problems.length → 0   (with the clean dataset)
```

- **Solución:**

<details>
<summary>Ver solución</summary>

```js
const REQUIRED_FIELDS = ["name", "role", "occupation", "affiliation", "status", "history", "arcs"];

function normalizeDataset(characters) {
  const seenIds = new Set();
  const problems = [];

  const clean = characters.map((c) => {
    if (!c.id || seenIds.has(c.id)) {
      problems.push(`Duplicate or missing id: "${c.id}"`);
    }
    if (c.id) seenIds.add(c.id);

    for (const field of REQUIRED_FIELDS) {
      if (c[field] == null) problems.push(`${c.id ?? "<no-id>"}: missing "${field}"`);
    }

    const aliases = [...new Set(c.aliases.map((a) => a.trim()).filter(Boolean))];
    const relationships = c.relationships.map((r) => ({
      ...r,
      name: r.name.trim(),
      relation: r.relation.trim(),
    }));
    const quotes = c.quotes.map((q) => q.trim()).filter(Boolean);

    return { ...c, aliases, relationships, quotes };
  });

  return { characters: clean, problems };
}

const { characters: cleanCast, problems } = normalizeDataset(characters);
console.log(`Problems found: ${problems.length}`);
problems.forEach((p) => console.log(" -", p));
```

- **Explicación:** `seenIds` detecta ids duplicados o ausentes; `REQUIRED_FIELDS`
  hace cumplir el esquema. `[...new Set(...)]` deduplica tras recortar, y
  `.filter(Boolean)` elimina cadenas vacías. Cada objeto limpio es una copia
  nueva (`{ ...c, ... }`), dejando la fuente intacta, y todos los hallazgos se
  acumulan en un único array `problems`.

</details>

- **Buenas prácticas:**
  - Separa la normalización (transformación) de la validación (informe) para que quien llame pueda ignorar los problemas cuando quiera.
  - Usa `Set` para comprobar unicidad; `c[field] == null` detecta tanto `undefined` como `null`.
  - Mantén la validación *sin lanzar excepciones* para datos masivos; informa y continúa.
  - Prefiere copias a la mutación in situ en todo pipeline de limpieza.
- **Reto extra:** Añade un paso `validateRelationships(clean, cast)` que informe
  de los nombres de relación que apuntan a personajes que no existen en el
  conjunto de datos.

---

## A6. Autocompletado con un trie de prefijos

- **Descripción:** Construye un trie de prefijos con cada nombre y alias de
  personaje y, después, implementa un `autocomplete(prefix)` que devuelva todos
  los nombres completos cuyo nombre/alias empiece por el prefijo dado. Devuelve
  los resultados ordenados alfabéticamente.
- **Tipo de ejercicio / algoritmo:** Construcción y recorrido de un trie (árbol de
  prefijos); recolección en profundidad.
- **Requisitos:** Coincidencia sin distinguir mayúsculas. Los resultados deben
  ser las cadenas exactas de la fuente (con las mayúsculas originales).
- **Ejemplo:**

```text
autocomplete(trie, "ko")
→ ["Kogoro Mouri"]

autocomplete(trie, "mi")
→ ["Miwako Sato"]

autocomplete(trie, "shi")
→ ["Shiho Miyano", "Shinichi Kudo"]
```

- **Solución:**

<details>
<summary>Ver solución</summary>

```js
function buildTrie(names) {
  const root = {};

  for (const name of names) {
    let node = root;
    for (const ch of name.toLowerCase()) {
      node[ch] ??= {};
      node = node[ch];
    }
    node.$ = name;
  }

  return root;
}

function autocomplete(trie, prefix) {
  const p = prefix.trim().toLowerCase();
  let node = trie;

  for (const ch of p) {
    node = node?.[ch];
    if (!node) return [];
  }

  const results = [];
  const stack = [node];

  while (stack.length > 0) {
    const current = stack.pop();
    if (current.$) results.push(current.$);
    stack.push(...Object.values(current).filter((v) => typeof v === "object"));
  }

  return results.sort();
}

const allNames = characters.flatMap((c) => [c.name, ...c.aliases]);
const trie = buildTrie(allNames);

console.log(autocomplete(trie, "ko")); // ["Kogoro Mouri"]
console.log(autocomplete(trie, "mi"));
```

- **Explicación:** Construcción: se desciende (o se crea) un nodo por carácter en
  minúscula; al final se guarda el nombre original bajo la clave `$`. Búsqueda:
  se recorre el prefijo y luego se hace un recorrido en profundidad con una pila
  explícita recogiendo cada `$` situado debajo. Las claves son caracteres sueltos
  y letras, así que `Object.values(current)` puede filtrarse a nodos hijo
  (`typeof v === "object"`) excluyendo la cadena `$` y las claves primitivas.

</details>

- **Buenas prácticas:**
  - Un trie da búsquedas en O(longitud del prefijo) independientemente del tamaño del conjunto de datos.
  - Usa una clave centinela (`$`) que no pueda colisionar con los caracteres de entrada.
  - El recorrido iterativo con una pila explícita evita los límites de profundidad de recursión.
  - Precalcula el trie una vez y reutilízalo para muchas consultas.
- **Reto extra:** Devuelve objetos `{ name, aliases, character }` agrupados por
  personaje en lugar de cadenas planas, y clasifica los resultados con las
  coincidencias de prefijo exacto primero.

---

# Proyecto final: informe wiki completo

- **Descripción:** Combina los ejercicios en un único generador de informes
  autocontenido: recuentos, elenco por arco, personajes más conectados, el camino
  más corto entre Conan y Gin y el informe de relaciones unidireccionales — todo
  ensamblado con los helpers construidos antes. Esto es una mini API de wiki para
  fans.
- **Tipo de ejercicio / algoritmo:** Composición de pipelines; integración de
  filtros, agregaciones, algoritmos de grafos y formateo.
- **Requisitos:** Reutiliza los helpers anteriores (puedes copiarlos). Produce un
  único objeto de informe estructurado y un resumen impreso.
- **Ejemplo de salida (extracto):**

```text
=== Detective Conan — Data Report ===
Total characters : 22
Affiliations     : largest "Black Organization" (6)
Quotes collected : 26

Arc cast sizes (top 3):
  The Bourbon Arc : 17
  Black Organization : 15
  The Origin : 12

Most connected:
  #1 Conan Edogawa    (14 relationships)
  #2 Vermouth         ( 8 relationships)
  #3 Gin              ( 8 relationships)

Shortest path Conan Edogawa → Gin: 1 hop
  Conan Edogawa → Gin

One-way relationships (asymmetries in the data): 7
  Ran Mouri → Ai Haibara
  Hiroshi Agasa → Ran Mouri
  ...
```

- **Solución:**

<details>
<summary>Ver solución</summary>

```js
function buildWikiReport(characters, arcs) {
  const totalQuotes = characters.reduce((n, c) => n + c.quotes.length, 0);

  const affiliations = countBy(characters, "affiliation"); // B3
  const largestAffiliation = Object.entries(affiliations).sort((a, b) => b[1] - a[1])[0];

  const cast = indexByArc(characters, arcs); // I1
  const arcSizes = arcs
    .map((a) => ({ name: a.name, size: cast[a.id].length }))
    .sort((a, b) => b.size - a.size);

  const topConnected = rankByConnections(characters, 3); // I4

  const adj = undirectedAdjacency(characters); // I3 / A1
  const conanToGin = shortestPath(adj, "Conan Edogawa", "Gin"); // A1

  const { oneWay } = classifyRelationships(buildDirectedGraph(characters), characters); // A3

  return {
    totalCharacters: characters.length,
    totalQuotes,
    largestAffiliation,
    arcSizes,
    topConnected,
    conanToGin,
    oneWay,
  };
}

function printWikiReport(report) {
  console.log("=== Detective Conan — Data Report ===\n");
  console.log(`Total characters : ${report.totalCharacters}`);
  console.log(
    `Affiliations     : largest "${report.largestAffiliation[0]}" (${report.largestAffiliation[1]})`,
  );
  console.log(`Quotes collected : ${report.totalQuotes}\n`);

  console.log("Arc cast sizes (top 3):");
  report.arcSizes.slice(0, 3).forEach(({ name, size }) => console.log(`  ${name} : ${size}`));

  console.log("\nMost connected:");
  report.topConnected.forEach((c, i) =>
    console.log(`  #${i + 1} ${c.name.padEnd(18)} (${c.relationships} relationships)`),
  );

  const hops = report.conanToGin.length - 1;
  console.log(
    `\nShortest path Conan Edogawa → Gin: ${hops} ${hops === 1 ? "hop" : "hops"}`,
  );
  console.log(`  ${report.conanToGin.join(" → ")}`);

  console.log(`\nOne-way relationships (asymmetries in the data): ${report.oneWay.length}`);
  report.oneWay.forEach(({ from, to }) => console.log(`  ${from} → ${to}`));
}

const report = buildWikiReport(characters, arcs);
printWikiReport(report);
```

- **Explicación:** La función de informe compone los helpers construidos antes en
  un único objeto de datos: recuentos de frecuencia, índice invertido de arcos,
  clasificación y dos algoritmos de grafos. La impresora está deliberadamente
  separada del constructor para que el informe pueda serializarse (JSON,
  respuesta de API) sin mezclar lógica de formato.

</details>

- **Buenas prácticas:**
  - Compón helpers pequeños y probados en lugar de reimplementar la lógica.
  - Separa el ensamblado de datos de la presentación (constructor vs. impresora).
  - Devuelve un objeto plano desde los constructores de informes para que sean trivialmente comprobables y serializables.
  - Mantén alineados los resúmenes impresos (`.padEnd`) para una salida legible.
- **Reto extra:** Añade una función `toCSV(report)` que serialice el elenco y la
  pertenencia a arcos en CSV, y una bandera `--json` que imprima
  `JSON.stringify(report, null, 2)`.

---

*Fin del cuaderno. Consejo de práctica: reescribe cada solución de memoria antes
de volver a mirarla — así se asientan los hábitos de manipulación de datos.*
