import { characters } from "./data.js";

export function* paginate(list, pageSize) {
  for (let i = 0; i < list.length; i += pageSize) {
    yield list.slice(i, i + pageSize);
  }
}

export function paginatedCatalog(characters, { pageSize = 5, searchTerm = "", sortBy = "name" } = {}) {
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

if (import.meta.main) {
  for (const page of paginatedCatalog(characters, { pageSize: 2, searchTerm: "organization" })) {
    console.log(page.map((c) => c.name).join(", "));
  }
}
