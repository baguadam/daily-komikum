import { motion } from "framer-motion";
import type { QuoteItem } from "@/types";
import { categoryStyles } from "@/utils/styling";
import CategoryBadge from "./CategoryBadge";
import Image from "next/image";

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
      key={item.quote.text}
      initial={{ opacity: 0, y: 40, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -20, scale: 0.9 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className={`mt-6 rounded-3xl p-5 border backdrop-blur shadow-xl ${
        categoryStyles[item.quote.category]
      }`}
    >
      <div className="flex items-center gap-4">
        <Image
          src={person.avatar}
          alt={person.name}
          width={64}
          height={64}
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

      <CategoryBadge category={quote.category} todayKey={todayKey} />
    </motion.div>
  );
}
