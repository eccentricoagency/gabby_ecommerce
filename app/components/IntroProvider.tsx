"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { motion } from "framer-motion";

const IntroContext = createContext(false);

export const useIntro = () => useContext(IntroContext);

// Stessa struttura di comandi per entrambi i path: solo così Framer può
// interpolare (morphing) da un bordo frastagliato "a setola" a un rettangolo
// pieno, così la pennellata si "richiude" senza lasciare spuntoni bianchi.
const JAGGED_D =
  "M0,0 L0,100 L100,100 L80,90 L100,82 L78,74 L100,64 L80,55 L100,46 L79,36 L100,26 L82,16 L100,8 L100,0 Z";
const SOLID_D =
  "M0,0 L0,100 L100,100 L100,90 L100,82 L100,74 L100,64 L100,55 L100,46 L100,36 L100,26 L100,16 L100,8 L100,0 Z";

const strokes = [
  { top: "0%", height: "36%", delay: 0, duration: 0.85, flip: false },
  { top: "34%", height: "38%", delay: 0.1, duration: 0.95, flip: true },
  { top: "70%", height: "30%", delay: 0.18, duration: 0.8, flip: false },
];

const EASE = [0.22, 0.61, 0.18, 1] as const;

export default function IntroProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [stage, setStage] = useState<"paint" | "exit" | "done">("paint");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStage("done");
      return;
    }

    document.body.style.overflow = "hidden";
    const toExit = setTimeout(() => setStage("exit"), 1150);
    const toDone = setTimeout(() => {
      setStage("done");
      document.body.style.overflow = "";
    }, 1350);
    return () => {
      clearTimeout(toExit);
      clearTimeout(toDone);
      document.body.style.overflow = "";
    };
  }, []);

  const revealed = stage === "exit" || stage === "done";

  return (
    <IntroContext.Provider value={revealed}>
      {children}
      {stage !== "done" && (
        <motion.div
          aria-hidden
          className="fixed inset-0 z-[999] overflow-hidden"
          animate={{ opacity: revealed ? 0 : 1 }}
          transition={{ duration: 0.25, ease: "easeInOut" }}
          style={{ pointerEvents: revealed ? "none" : "auto" }}
        >
          <div className="absolute inset-0 bg-white" />
          {strokes.map((s, i) => (
            <motion.div
              key={i}
              className="absolute left-0 w-full"
              style={{ top: s.top, height: s.height }}
              initial={{ x: "-100%", rotate: -1.5 }}
              animate={{ x: "0%", rotate: 0 }}
              transition={{ duration: s.duration, delay: s.delay, ease: EASE }}
            >
              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="h-full w-full"
                style={s.flip ? { transform: "scaleY(-1)" } : undefined}
              >
                <motion.path
                  initial={{ d: JAGGED_D }}
                  animate={{ d: SOLID_D }}
                  transition={{
                    duration: s.duration,
                    delay: s.delay,
                    ease: EASE,
                  }}
                  fill="#ffd40d"
                />
              </svg>
            </motion.div>
          ))}
        </motion.div>
      )}
    </IntroContext.Provider>
  );
}
