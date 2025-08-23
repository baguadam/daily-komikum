import { motion } from "framer-motion";
import type { QuoteItem } from "@/types";
import { categoryBadges, categoryStyles } from "@/utils/styling";

type Props = {
  item: QuoteItem;
  todayKey?: string;
  onCopy?: () => void;
  onReroll?: () => void;
};

export default function QuoteCard({ item, todayKey }: Props) {
  const { person, quote } = item;

  return (
    <motion.div
      key={quote.text}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.35 }}
      className={`mt-6 rounded-3xl p-5 border backdrop-blur shadow-xl ${
        categoryStyles[quote.category]
      }`}
    >
      <div className="flex items-center gap-4">
        <img
          src={person.avatar}
          alt={person.name}
          className="h-16 w-16 rounded-2xl object-cover ring-2 ring-white/20"
        />
        <div>
          <div className="text-xs uppercase tracking-wider text-slate-300">
            Mai komikum
          </div>
          <div className="text-lg sm:text-xl font-bold">{person.name}</div>
        </div>
      </div>

      <blockquote className="mt-5 text-xl sm:text-2xl leading-snug font-semibold text-slate-100">
        “{quote.text}”
      </blockquote>

      <div className="mt-4 flex items-center gap-2 text-xs">
        <span
          className={`inline-flex items-center rounded-full border px-2 py-1 ${
            categoryBadges[quote.category]
          }`}
        >
          {quote.category}
        </span>
        {todayKey && <span className="text-slate-400">Dátum: {todayKey}</span>}
      </div>
    </motion.div>
  );
}
