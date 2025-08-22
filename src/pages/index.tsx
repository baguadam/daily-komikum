import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// People + quotes
const PEOPLE = [
  {
    name: "Matyi",
    avatar: "/matyi.png",
    quotes: [
      "köztünk szólva",
      "személytelen lett a csoport",
      "megkomolyodtam",
      "konzervatívan",
      "kérdezz valamit",
      "mondj egy témát",
      "ez már nem az a kor",
      "24 évesen nem fogok lányok után rohangálni",
      "Rozi nem áll készen egy kapcsolatra",
      'tipikus magyar cég, ilyen "igenis uram"',
      "kár volt neki említeni a hb-t",
      "szombat munkanap",
      "Lisoczki meg a társasága elég furák",
      "Bruno hazamegy a 0:50-essel",
      "fenn kell tartani a jó szaktársi viszonyt",
      "Lasocki",
      "Kicsoda? Milyen Hanna?",
    ],
  },
  {
    name: "Barna",
    avatar: "/barna.png",
    quotes: [
      "Ottó barátom",
      "beköltözöm a BlackRocktól 5 percre",
      "Idén nyáron megtanulok Angularozni",
      "Azt még megeszed?",
    ],
  },
  {
    name: "Markó",
    avatar: "/marko.png",
    quotes: ["Uhh, seggel nem jó hugyozni", "Bugatti kispöfögő"],
  },
  {
    name: "Krisi",
    avatar: "/krisi.png",
    quotes: [
      "Andiamo Ragazzi Vaffankulo",
      "BMW X6-os",
      "Levilloglak, Suzuki",
      "Rá kell menni boxosba",
    ],
  },
  {
    name: "Horvi",
    avatar: "/horvi.png",
    quotes: ["Kádam, ne idegelj!", "Tudod, hogy megy ez!"],
  },
];

function mulberry32(seed: number) {
  let t = seed + 0x6d2b79f5;
  return function () {
    t |= 0;
    t = (t + 0x6d2b79f5) | 0;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

function dateSeed(d = new Date()) {
  const y = d.getFullYear();
  const m = d.getMonth() + 1;
  const day = d.getDate();
  return y * 10000 + m * 100 + day;
}

function pickDailyRandom<T>(items: T[]): T {
  const rng = mulberry32(dateSeed());
  const idx = Math.floor(rng() * items.length);
  return items[idx];
}

const QUOTE_POOL = PEOPLE.flatMap((p) =>
  p.quotes.map((q) => ({ person: p, quote: q }))
);

export default function Home() {
  const [todayPick, setTodayPick] = useState<any>(null);
  const todayKey = useMemo(() => new Date().toISOString().slice(0, 10), []);

  useEffect(() => {
    const saved = localStorage.getItem("napi-komikum-" + todayKey);
    if (saved) {
      setTodayPick(JSON.parse(saved));
    }
  }, [todayKey]);

  const reveal = () => {
    const pick = pickDailyRandom(QUOTE_POOL);
    setTodayPick(pick);
    localStorage.setItem("napi-komikum-" + todayKey, JSON.stringify(pick));
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-900 to-slate-800 text-white flex items-center justify-center p-4">
      <div className="w-full max-w-md">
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
            Egy véletlenszerű mondat a baráti körből minden napra.
          </p>
        </header>

        <motion.button
          onClick={reveal}
          whileTap={{ scale: 0.98 }}
          className="w-full py-4 px-6 rounded-2xl font-semibold bg-gradient-to-r from-emerald-500 to-cyan-500 shadow-lg shadow-emerald-900/30 hover:opacity-95 focus:outline-none focus:ring-4 focus:ring-emerald-400/40"
        >
          Mutasd a napi Komikumot!
        </motion.button>

        <AnimatePresence mode="wait">
          {todayPick && (
            <motion.div
              key={todayPick.quote}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35 }}
              className="mt-6 bg-white/5 backdrop-blur rounded-3xl p-5 border border-white/10 shadow-xl"
            >
              <div className="flex items-center gap-4">
                <img
                  src={todayPick.person.avatar}
                  alt={todayPick.person.name}
                  className="h-16 w-16 rounded-2xl object-cover ring-2 ring-white/20"
                />
                <div>
                  <div className="text-xs uppercase tracking-wider text-slate-300">
                    Mai komikum
                  </div>
                  <div className="text-lg sm:text-xl font-bold">
                    {todayPick.person.name}
                  </div>
                </div>
              </div>

              <blockquote className="mt-5 text-xl sm:text-2xl leading-snug font-semibold text-slate-100">
                “{todayPick.quote}”
              </blockquote>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
