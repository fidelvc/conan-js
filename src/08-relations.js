import { characters } from "./data.js";

export function findDeclared(from, toName) {
  const needle = toName.toLowerCase();
  return from.relationships.find((r) => r.name.toLowerCase() === needle);
}

export function relationBetween(from, to) {
  const declared = findDeclared(from, to.name) ?? findDeclared(to, from.name);

  if (!declared) {
    return `No direct relationship found between ${from.name} and ${to.name}.`;
  }

  const [owner, label] = findDeclared(from, to.name)
    ? [from.name, findDeclared(from, to.name).relation]
    : [to.name, findDeclared(to, from.name).relation];

  return `${owner} considers ${from.name === owner ? to.name : from.name} their '${label}'.`;
}

if (import.meta.main) {
  const byName = Object.fromEntries(characters.map((c) => [c.id, c]));
  console.log(relationBetween(byName["conan-edogawa"], byName["gin"]));
  console.log(relationBetween(byName["kazuha-toyama"], byName["gin"]));
}
