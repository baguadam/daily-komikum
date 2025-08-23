import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Category, Phase } from "@/types";

type Props = {
  category: Category;
  onComplete: () => void; // called when the reveal finishes
};

export default function PackReveal({ category, onComplete }: Props) {
  const [phase, setPhase] = useState<Phase>("intro");

  // Category-based colors
  const colors = useMemo(() => {
    switch (category) {
      case Category.Legendary:
        return {
          glow: "shadow-[0_0_80px_rgba(250,204,21,0.5)]",
          gradient: "from-yellow-400 via-amber-300 to-yellow-200",
          beams: "bg-yellow-400/30",
        };
      case Category.Rare:
        return {
          glow: "shadow-[0_0_80px_rgba(99,102,241,0.45)]",
          gradient: "from-indigo-400 via-sky-300 to-indigo-200",
          beams: "bg-indigo-400/30",
        };
      default:
        return {
          glow: "shadow-[0_0_60px_rgba(148,163,184,0.35)]",
          gradient: "from-slate-300 via-slate-200 to-slate-100",
          beams: "bg-slate-300/25",
        };
    }
  }, [category]);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase("burst"), 650); // glow & shake
    const t2 = setTimeout(() => setPhase("done"), 3000); // beams burst -> done
    const t3 = setTimeout(onComplete, 3000); // show the card
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {phase !== "done" && (
        <motion.div
          key="overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="fixed inset-0 z-[60] bg-slate-950/80 backdrop-blur-sm"
        >
          {/* Center stage */}
          <div className="absolute inset-0 flex items-center justify-center">
            {/* Beams behind the pack */}
            <div className="relative w-[20rem] h-[28rem]">
              <div className="absolute inset-0">
                {[...Array(6)].map((_, i) => (
                  <motion.span
                    key={i}
                    className={`absolute left-1/2 top-1/2 h-[140%] w-1 rounded-full ${colors.beams}`}
                    style={{ transformOrigin: "center" }}
                    initial={{ rotate: i * (360 / 6), scaleY: 0.3, opacity: 0 }}
                    animate={{
                      scaleY: phase === "burst" ? 1 : 0.3,
                      opacity: phase === "burst" ? 1 : 0,
                    }}
                    transition={{ duration: 0.5, delay: 0.05 * i }}
                  />
                ))}
              </div>

              {/* The “pack” placeholder card */}
              <motion.div
                className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${colors.gradient} border border-white/30 ${colors.glow}`}
                initial={{ scale: 0.9, rotate: 0 }}
                animate={{
                  scale: phase === "intro" ? [0.9, 1.02, 1] : 1,
                  rotate: phase === "intro" ? [0, 0.6, -0.6, 0] : 0,
                }}
                transition={{ duration: 0.7 }}
              >
                {/* Shimmer */}
                <motion.div
                  className="absolute -inset-1 rounded-[1.75rem] bg-gradient-to-r from-white/0 via-white/30 to-white/0"
                  initial={{ x: "-120%" }}
                  animate={{ x: "120%" }}
                  transition={{
                    duration: 1.1,
                    repeat: phase === "done" ? 0 : Infinity,
                    repeatDelay: phase === "done" ? 0 : 0.2,
                  }}
                />
                {/* Inner dark frame to mimic a sealed pack */}
                <div className="absolute inset-3 rounded-2xl bg-black/15 backdrop-blur-[2px] border border-white/20" />
              </motion.div>

              {/* Particle burst on “rare/legendary” */}
              {(category === Category.Rare ||
                category === Category.Legendary) && (
                <div className="pointer-events-none">
                  {[...Array(category === Category.Legendary ? 24 : 12)].map(
                    (_, i) => (
                      <motion.span
                        key={`p-${i}`}
                        className="absolute left-1/2 top-1/2 h-1 w-1 rounded-full bg-white/90"
                        initial={{ x: 0, y: 0, scale: 0, opacity: 0 }}
                        animate={
                          phase === "burst"
                            ? {
                                x:
                                  Math.cos((i / Math.PI) * 3) * 120 +
                                  (i % 2 ? 18 : -18),
                                y:
                                  Math.sin((i / Math.PI) * 3) * 120 +
                                  (i % 3 ? -12 : 12),
                                scale: [0, 1, 0.8, 0],
                                opacity: [0, 1, 1, 0],
                              }
                            : {}
                        }
                        transition={{ duration: 0.8, delay: 0.02 * i }}
                      />
                    )
                  )}
                </div>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
