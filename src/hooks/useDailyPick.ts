import { useEffect, useMemo, useState } from "react";
import { pickDailyRandom } from "@/utils/random";
import type { QuoteItem, Person } from "@/types";

export function buildQuotePool(people: Person[]): QuoteItem[] {
  return people.flatMap((p) => p.quotes.map((q) => ({ person: p, quote: q })));
}

export function useDailyPick(pool: QuoteItem[]) {
  const [todayPick, setTodayPick] = useState<QuoteItem | null>(null);
  const todayKey = useMemo(() => new Date().toISOString().slice(0, 10), []);

  // load stored pick so it stays the same for the day on this device
  useEffect(() => {
    const saved = localStorage.getItem("napi-komikum-" + todayKey);
    if (saved) setTodayPick(JSON.parse(saved));
  }, [todayKey]);

  const reveal = () => {
    const pick = pickDailyRandom(pool);
    setTodayPick(pick);
    localStorage.setItem("napi-komikum-" + todayKey, JSON.stringify(pick));
  };

  return { todayPick, todayKey, reveal };
}
