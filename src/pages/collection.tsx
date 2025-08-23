import { PEOPLE } from "@/data/people";
import { buildQuotePool } from "@/hooks/useDailyPick";
import { QuoteItem } from "@/types";
import { useMemo } from "react";
import { loadCollection } from "@/utils/storage";
import Navigation from "@/components/collection/Navigation";
import Card from "@/components/collection/Card";

// Build full card pool
const ALL_CARDS = buildQuotePool(PEOPLE);

export default function CollectionPage() {
  const ownedIds = useMemo(() => new Set(loadCollection()), []);
  const collected = ALL_CARDS.filter((c) => ownedIds.has(c.id));

  // Group by person
  const grouped: Record<string, QuoteItem[]> = {};
  for (const card of ALL_CARDS) {
    if (!grouped[card.person.name]) grouped[card.person.name] = [];
    grouped[card.person.name].push(card);
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-800 text-white">
      {/* Top navigation */}
      <Navigation
        collectedLength={collected.length}
        allCardsLength={ALL_CARDS.length}
      />

      {/* Content */}
      <div className="p-6 space-y-10">
        {Object.entries(grouped).map(([person, cards]) => (
          <section key={person}>
            <h2 className="text-lg font-bold mb-4 border-l-4 border-emerald-400 pl-3">
              {person}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {cards.map((card) => {
                const unlocked = ownedIds.has(card.id);
                return <Card key={card.id} card={card} unlocked={unlocked} />;
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
