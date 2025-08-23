import { useEffect, useMemo, useState } from "react";
import { pickDailyRandom } from "@/utils/random";
import type { QuoteItem, Person } from "@/types";

export function buildQuotePool(people: Person[]): QuoteItem[] {
  return people.flatMap((p) => p.quotes.map((q) => ({ person: p, quote: q })));
}

export function useDailyPick(pool: QuoteItem[]) {
  const [todayPick, setTodayPick] = useState<QuoteItem | null>(null);
  const [pending, setPending] = useState<QuoteItem | null>(null);
  const [isRevealing, setIsRevealing] = useState(false);
  const todayKey = useMemo(() => new Date().toISOString().slice(0, 10), []);

  // load stored pick so it stays the same for the day on this device
  useEffect(() => {
    const saved = localStorage.getItem("napi-komikum-" + todayKey);
    if (saved) setTodayPick(JSON.parse(saved));
  }, [todayKey]);

  const startReveal = () => {
    const pick = pickDailyRandom(pool);
    setPending(pick);
    setIsRevealing(true);
  };

  const finishReveal = () => {
    if (!pending) return;
    setTimeout(() => {
      setTodayPick(pending);
      localStorage.setItem("napi-komikum-" + todayKey, JSON.stringify(pending));
      setIsRevealing(false);
      setPending(null);
    }, 500);
  };

  return {
    todayPick,
    todayKey,
    startReveal,
    finishReveal,
    isRevealing,
    pending,
  };
}
