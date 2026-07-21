"use client";

import { useEffect, useRef } from "react";
import {
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { funnelDisplay } from "../fonts/fonts";

// Mantiene v dentro [min, max) facendolo "avvolgere" — così il loop
// infinito non ha mai uno scatto quando si resetta.
function wrap(min: number, max: number, v: number) {
  const range = max - min;
  const mod = (((v - min) % range) + range) % range;
  return mod + min;
}

const REPEATS = 14;

export default function ScrollMarquee({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  // Due rendering (mobile più grande, desktop invariato): stessa logica di
  // scroll condivisa, ma ognuno misura e aggiorna il proprio path.
  const mobileTextPathRef = useRef<SVGTextPathElement>(null);
  const desktopTextPathRef = useRef<SVGTextPathElement>(null);
  const mobileUnitLengthRef = useRef(0);
  const desktopUnitLengthRef = useRef(0);
  const offset = useMotionValue(0);

  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400,
  });
  // Proporzionale alla velocità di scroll: a scroll fermo vale 0, quindi
  // la scritta non si muove finché non stai effettivamente scrollando.
  const velocityFactor = useTransform(
    smoothVelocity,
    [-650, 650],
    [-105, 105]
  );

  useEffect(() => {
    // Rimisura entrambe le versioni: solo quella visibile in questo
    // momento restituisce una lunghezza reale (l'altra, nascosta via CSS,
    // vale 0 e resta sul fallback finché non torna visibile). Riascolta
    // il resize così, se si attraversa il breakpoint lg in sessione (es.
    // rotazione tablet), la versione appena mostrata viene rimisurata.
    function measure() {
      if (mobileTextPathRef.current) {
        const len = mobileTextPathRef.current.getComputedTextLength();
        if (len > 0) mobileUnitLengthRef.current = len / REPEATS;
      }
      if (desktopTextPathRef.current) {
        const len = desktopTextPathRef.current.getComputedTextLength();
        if (len > 0) desktopUnitLengthRef.current = len / REPEATS;
      }
    }
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [text]);

  useAnimationFrame((_, delta) => {
    const factor = velocityFactor.get();
    if (factor !== 0) {
      // Scroll verso il basso (velocità positiva) -> scritta a sinistra.
      // Scroll verso l'alto (velocità negativa) -> scritta a destra.
      offset.set(offset.get() - factor * (delta / 1000));
    }
    // offset resta in uno spazio "normalizzato" 0..-100 (comodo per
    // tarare la velocità), poi lo convertiamo in unità reali del path
    // usando la lunghezza misurata di una singola ripetizione.
    const wrapped = wrap(-100, 0, offset.get());

    const mobileUnit = mobileUnitLengthRef.current || 900;
    mobileTextPathRef.current?.setAttribute(
      "startOffset",
      `${(wrapped / 100) * mobileUnit}`
    );

    const desktopUnit = desktopUnitLengthRef.current || 900;
    desktopTextPathRef.current?.setAttribute(
      "startOffset",
      `${(wrapped / 100) * desktopUnit}`
    );
  });

  const repeatedText = Array.from({ length: REPEATS }, () => text).join(
    "      "
  );

  return (
    <div aria-hidden className={`${funnelDisplay.variable} select-none ${className}`}>
      {/* Mobile: molto più grande */}
      <svg viewBox="0 0 1200 560" className="w-full lg:hidden">
        <path
          id="marquee-curve-mobile"
          d="M -300 460 Q 600 20 1500 460"
          fill="none"
        />
        <text
          fontSize="260"
          fontWeight={800}
          fill="#17150f"
          style={{ fontFamily: "var(--font-display)" }}
        >
          <textPath
            ref={mobileTextPathRef}
            href="#marquee-curve-mobile"
            xlinkHref="#marquee-curve-mobile"
            startOffset="0"
          >
            {repeatedText}
          </textPath>
        </text>
      </svg>

      {/* Desktop: invariata */}
      <svg viewBox="0 0 1200 380" className="hidden w-full lg:block">
        <path
          id="marquee-curve-desktop"
          d="M -300 320 Q 600 10 1500 320"
          fill="none"
        />
        <text
          fontSize="175"
          fontWeight={800}
          fill="#17150f"
          style={{ fontFamily: "var(--font-display)" }}
        >
          <textPath
            ref={desktopTextPathRef}
            href="#marquee-curve-desktop"
            xlinkHref="#marquee-curve-desktop"
            startOffset="0"
          >
            {repeatedText}
          </textPath>
        </text>
      </svg>
    </div>
  );
}
