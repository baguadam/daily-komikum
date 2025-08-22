import { motion } from "framer-motion";
import type { QuoteItem } from "@/types";

type Props = {
  item: QuoteItem;
  todayKey?: string;
  onCopy?: () => void;
  onReroll?: () => void;
};

export default function QuoteCard({ item, todayKey }: Props) {
  return (
    <motion.div
      key={item.quote}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.35 }}
      className="mt-6 bg-white/5 backdrop-blur rounded-3xl p-5 border border-white/10 shadow-xl"
    >
      <div className="flex items-center gap-4">
        <img
          src={item.person.avatar}
          alt={item.person.name}
          className="h-16 w-16 rounded-2xl object-cover ring-2 ring-white/20"
        />
        <div>
          <div className="text-xs uppercase tracking-wider text-slate-300">
            Mai komikum
          </div>
          <div className="text-lg sm:text-xl font-bold">{item.person.name}</div>
        </div>
      </div>

      <blockquote className="mt-5 text-xl sm:text-2xl leading-snug font-semibold text-slate-100">
        “{item.quote}”
      </blockquote>

      <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-slate-400">
        {todayKey && (
          <span className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-2 py-1">
            Dátum: {todayKey}
          </span>
        )}
      </div>
    </motion.div>
  );
}
