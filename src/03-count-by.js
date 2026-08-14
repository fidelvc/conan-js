import { characters } from "./data.js";

export function countBy(dataset, key) {
  return dataset.reduce((counts, item) => {
    const value = item[key];
    counts[value] = (counts[value] ?? 0) + 1;
    return counts;
  }, {});
}

export function printSorted(counts) {
  Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .forEach(([label, n]) => console.log(`${label}: ${n}`));
}

if (import.meta.main) {
  printSorted(countBy(characters, "affiliation"));
  console.log("---");
  printSorted(countBy(characters, "status"));
}
