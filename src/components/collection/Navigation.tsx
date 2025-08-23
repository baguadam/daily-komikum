import Link from "next/link";

type Props = {
  collectedLength: number;
  allCardsLength: number;
};

export default function Navigation({ collectedLength, allCardsLength }: Props) {
  return (
    <div className="p-4 flex items-center justify-between border-b border-slate-700 bg-slate-900/70 backdrop-blur sticky top-0 z-10">
      <Link
        href="/"
        className="text-emerald-400 hover:underline text-sm font-medium"
      >
        ← Vissza
      </Link>
      <div className="text-sm text-slate-300">
        Megszerzett kártyák:{" "}
        <span className="text-emerald-400 font-semibold">
          {collectedLength}
        </span>{" "}
        / {allCardsLength}
      </div>
    </div>
  );
}
