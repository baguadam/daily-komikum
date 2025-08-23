const COLLECTION_KEY = "napi-komikum-collection";

export function loadCollection(): string[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(COLLECTION_KEY) || "[]");
  } catch {
    return [];
  }
}

export function saveCollection(ids: string[]) {
  localStorage.setItem(COLLECTION_KEY, JSON.stringify(ids));
}
