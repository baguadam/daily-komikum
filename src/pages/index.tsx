import Header from "@/components/Header";
import PackReveal from "@/components/PackReveal";
import PrimaryButton from "@/components/PrimaryButton";
import QuoteCard from "@/components/QuoteCard";
import { PEOPLE } from "@/data/people";
import { buildQuotePool, useDailyPick } from "@/hooks/useDailyPick";
import { Category } from "@/types";

const QUOTE_POOL = buildQuotePool(PEOPLE);

export default function Home() {
  const {
    todayPick,
    todayKey,
    isRevealing,
    pending,
    startReveal,
    finishReveal,
  } = useDailyPick(QUOTE_POOL);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-900 to-slate-800 text-white flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Header />
        <PrimaryButton
          onClick={startReveal}
          disabled={!!todayPick || isRevealing}
        >
          Mutasd a napi Komikumot!
        </PrimaryButton>

        {todayPick && <QuoteCard item={todayPick} todayKey={todayKey} />}
      </div>

      {/* Overlay animation, runs BEFORE the card appears */}
      {isRevealing && pending && (
        <PackReveal
          category={pending.quote.category as Category}
          onComplete={finishReveal}
        />
      )}
    </div>
  );
}
