import { Category } from "@/types";

export const categoryStyles: Record<Category, string> = {
  [Category.Common]: "border-gray-500/20 bg-white/5 shadow-gray-900/20",
  [Category.Rare]: "border-indigo-400/40 bg-indigo-900/30 shadow-indigo-900/40",
  [Category.Legendary]:
    "border-yellow-400/60 bg-yellow-900/30 shadow-yellow-900/50",
};

export const categoryBadges: Record<Category, string> = {
  [Category.Common]: "text-gray-300 bg-gray-700/40 border-gray-600",
  [Category.Rare]: "text-indigo-200 bg-indigo-700/40 border-indigo-400/40",
  [Category.Legendary]: "text-yellow-200 bg-yellow-700/40 border-yellow-400/50",
};
