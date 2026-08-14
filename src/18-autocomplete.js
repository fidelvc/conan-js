import { characters } from "./data.js";

export function buildTrie(names) {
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

export function autocomplete(trie, prefix) {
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

if (import.meta.main) {
  const allNames = characters.flatMap((c) => [c.name, ...c.aliases]);
  const trie = buildTrie(allNames);

  console.log(autocomplete(trie, "ko"));
  console.log(autocomplete(trie, "mi"));
  console.log(autocomplete(trie, "shi"));
}
