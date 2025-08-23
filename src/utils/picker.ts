import { Category, Person } from "@/types";
import { loadCollection, saveCollection } from "./storage";

export function pickDailyCard<
  T extends { id: string; person: Person; quote: { category: Category } }
>(
  items: T[],
  weights: Record<Category, number> = {
    [Category.Common]: 0.6,
    [Category.Rare]: 0.3,
    [Category.Legendary]: 0.1,
  }
): T {
  const owned = new Set(loadCollection());
  const remaining = items.filter((it) => !owned.has(it.id));
  const pool = remaining.length > 0 ? remaining : items; // reset if complete

  // Group rarity + person
  const byCat: Record<Category, Record<string, T[]>> = {
    [Category.Common]: {},
    [Category.Rare]: {},
    [Category.Legendary]: {},
  };
  for (const it of pool) {
    const cat = it.quote.category;
    const person = it.person.name;
    if (!byCat[cat][person]) byCat[cat][person] = [];
    byCat[cat][person].push(it);
  }

  // Choose rarity by weights
  const availableCats = Object.entries(byCat).filter(
    ([, people]) => Object.values(people).flat().length > 0
  ) as [Category, Record<string, T[]>][];

  if (!availableCats.length) throw new Error("No cards available");

  let chosenCat: Category | null = null;
  while (!chosenCat) {
    const r = Math.random();
    if (r < weights[Category.Common]) chosenCat = Category.Common;
    else if (r < weights[Category.Common] + weights[Category.Rare])
      chosenCat = Category.Rare;
    else chosenCat = Category.Legendary;

    // If chosenCat has no items, loop again
    if (!byCat[chosenCat] || Object.keys(byCat[chosenCat]).length === 0) {
      chosenCat = null;
    }
  }

  const people = Object.entries(byCat[chosenCat]);
  const [, quotes] = people[Math.floor(Math.random() * people.length)];
  const pick = quotes[Math.floor(Math.random() * quotes.length)];

  owned.add(pick.id);
  saveCollection([...owned]);

  return pick;
}
