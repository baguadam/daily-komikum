import { useEffect, useMemo, useState } from "react";
import type { QuoteItem, Person } from "@/types";
import { dateKey } from "@/utils/random";
import { pickDailyCard } from "@/utils/picker";

export function buildQuotePool(people: Person[]): QuoteItem[] {
  return people.flatMap((p, pIdx) =>
    p.quotes.map((q, qIdx) => ({
      id: `${pIdx}-${qIdx}`, // unique per person+quote
      person: p,
      quote: q,
    }))
  );
}

export function useDailyPick(pool: QuoteItem[]) {
  const [todayPick, setTodayPick] = useState<QuoteItem | null>(null);
  const [pending, setPending] = useState<QuoteItem | null>(null);
  const [isRevealing, setIsRevealing] = useState(false);

  const todayKey = useMemo(() => dateKey(), []);

  // Load today's pick if it already exists in localStorage
  useEffect(() => {
    const saved = localStorage.getItem("daily-komikum-" + todayKey);
    if (saved) setTodayPick(JSON.parse(saved));
  }, [todayKey]);

  const startReveal = () => {
    // One card per day per device
    const pick = pickDailyCard(pool);
    setPending(pick);
    setIsRevealing(true);
  };

  const finishReveal = () => {
    if (!pending) return;
    // little delay so animation fades before showing card
    setTimeout(() => {
      setTodayPick(pending);
      localStorage.setItem(
        "daily-komikum-" + todayKey,
        JSON.stringify(pending)
      );
      setIsRevealing(false);
      setPending(null);
    }, 300);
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
