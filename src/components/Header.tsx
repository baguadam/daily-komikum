import { motion } from "framer-motion";
import Link from "next/link";

export default function Header() {
  return (
    <header className="text-center mb-6">
      <motion.h1
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="text-3xl sm:text-4xl font-extrabold tracking-tight"
      >
        Napi <span className="text-emerald-400">Komikum</span>
      </motion.h1>

      <p className="text-slate-300 mt-2 text-sm">
        Egy véletlenszerű mondat a baráti körből minden napra.{" "}
        <Link
          href="/collection"
          className="text-emerald-400 hover:underline font-medium"
        >
          Gyűjtemény →
        </Link>
      </p>
    </header>
  );
}
