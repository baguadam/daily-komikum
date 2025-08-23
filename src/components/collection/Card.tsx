import { QuoteItem } from "@/types";
import { categoryStyles } from "@/utils/styling";
import { motion } from "framer-motion";
import Image from "next/image";

type Props = {
  card: QuoteItem;
  unlocked: boolean;
};

export default function Card({ card, unlocked }: Props) {
  return (
    <motion.div
      key={card.id}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`rounded-2xl p-4 border backdrop-blur shadow-md ${
        categoryStyles[card.quote.category]
      }`}
    >
      {unlocked ? (
        <>
          <div className="flex items-center gap-3">
            <Image
              src={card.person.avatar}
              alt={card.person.name}
              width={48}
              height={48}
              className="h-12 w-12 rounded-xl object-cover ring-2 ring-white/20"
            />
            <div>
              <div className="text-sm font-bold">{card.person.name}</div>
              <div className="text-xs opacity-75">{card.quote.category}</div>
            </div>
          </div>
          <blockquote className="mt-3 text-base leading-snug font-medium text-slate-100">
            “{card.quote.text}”
          </blockquote>
        </>
      ) : (
        <div className="flex flex-col items-center justify-center h-28">
          <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center mb-2">
            <span className="text-lg">🔒</span>
          </div>
          <span className="text-xs">Rejtett</span>
        </div>
      )}
    </motion.div>
  );
}
