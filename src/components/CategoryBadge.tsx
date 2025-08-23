import { Category } from "@/types";
import { categoryBadges } from "@/utils/styling";

type Props = {
  category: Category;
  todayKey?: string;
};

export default function CategoryBadge({ category, todayKey }: Props) {
  return (
    <div className="mt-4 flex items-center gap-2 text-xs">
      <span
        className={`inline-flex items-center rounded-full border px-2 py-1 ${categoryBadges[category]}`}
      >
        {category}
      </span>
      {todayKey && <span className="text-slate-400">Dátum: {todayKey}</span>}
    </div>
  );
}
