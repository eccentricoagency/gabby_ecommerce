"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { FiArrowRight } from "react-icons/fi";
import { caveat, funnelDisplay, funnelSans } from "../fonts/fonts";
import { useIntro } from "./IntroProvider";

const textContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.16, delayChildren: 0.05 } },
};

const textItem = {
  hidden: { opacity: 0, y: 46 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const },
  },
};

const TITLE_LINES = ["Porta il gioco", "fuori dallo", "schermo"];

const letterContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.044, delayChildren: 0 } },
};

const letterReveal = {
  hidden: { y: "140%", opacity: 0, rotate: 14, scale: 0.4 },
  visible: {
    y: "0%",
    opacity: 1,
    rotate: 0,
    scale: 1,
    transition: {
      type: "spring" as const,
      stiffness: 148,
      damping: 9.5,
      mass: 1,
    },
  },
};

export default function Hero({ isLoggedIn = false }: { isLoggedIn?: boolean }) {
  const introDone = useIntro();

  return (
    <section
      className={`${funnelDisplay.variable} ${funnelSans.variable} ${caveat.variable} relative min-h-[105vh] overflow-hidden rounded-b-[64px] lg:rounded-b-[96px] font-[family-name:var(--font-sans)] text-[#17150f]`}
    >
      {/* Pattern di sfondo */}
      <div
        aria-hidden
        className="absolute inset-0 -z-30 bg-[#ffd100] bg-cover bg-center"
        style={{ backgroundImage: "url('/gabby-bg.jpg')" }}
      />
      {/* Blob chiaro: schiarisce il pattern sotto il titolo per leggibilità */}
      <div
        aria-hidden
        className="absolute -z-20 -left-40 top-10 h-[60vh] w-[60vh] rounded-full bg-[#ffe368] opacity-70 blur-[90px]"
      />

      {/* Overlay giallo: copre il pattern ovunque e lo lascia visibile solo dietro il personaggio (mobile) */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[#ffd40d] lg:hidden"
        style={{
          WebkitMaskImage:
            "radial-gradient(ellipse 65% 40% at 50% 90%, transparent 0%, transparent 35%, black 75%)",
          maskImage:
            "radial-gradient(ellipse 65% 40% at 50% 90%, transparent 0%, transparent 35%, black 75%)",
        }}
      />
      {/* Overlay giallo: copre il pattern ovunque e lo lascia visibile solo dietro il personaggio (desktop) */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 hidden bg-[#ffd40d] lg:block"
        style={{
          WebkitMaskImage:
            "radial-gradient(ellipse 42% 68% at 80% 62%, transparent 0%, transparent 35%, black 75%)",
          maskImage:
            "radial-gradient(ellipse 42% 68% at 80% 62%, transparent 0%, transparent 35%, black 75%)",
        }}
      />

      {/* Personaggio — versione mobile: sotto al blocco testo, attaccato al
          bordo inferiore della hero, ritagliato dal busto in su. */}
      <motion.div
        className="lg:hidden pointer-events-none absolute inset-x-0 -bottom-12 z-10 mx-auto h-[56vh] w-[86%] max-w-90 overflow-hidden"
        initial={{ opacity: 0, scale: 0.7, y: 40 }}
        animate={
          introDone
            ? { opacity: 1, scale: 1, y: 0 }
            : { opacity: 0, scale: 0.7, y: 40 }
        }
        transition={{ type: "spring", stiffness: 110, damping: 13, delay: 0.3 }}
      >
        <span className="absolute left-2 top-[8%] z-20 -rotate-[8deg] font-[family-name:var(--font-hand)] text-[24px] font-bold leading-[1.05] text-[#389EFF]">
          spedizioni in
          <br />
          tutta Italia!
        </span>
        <div className="relative h-full w-full motion-safe:animate-[float_5.5s_ease-in-out_infinite]">
          <Image
            src="/gabby-hero.png"
            alt="Gabby16Bit — il mascotte con la gabbianella"
            fill
            priority
            className="object-cover object-top drop-shadow-[0_28px_28px_rgba(23,21,15,0.2)]"
          />
        </div>
      </motion.div>

      {/* Personaggio — versione desktop: invariata, ancorata in basso a destra. */}
      <motion.div
        className="hidden pointer-events-none lg:block lg:absolute lg:right-[1%] lg:bottom-0 lg:h-auto lg:w-[34vw] lg:max-w-[560px] lg:min-w-[300px] z-10"
        initial={{ opacity: 0, scale: 0.7, x: 80 }}
        animate={
          introDone
            ? { opacity: 1, scale: 1, x: 0 }
            : { opacity: 0, scale: 0.7, x: 80 }
        }
        transition={{ type: "spring", stiffness: 110, damping: 13, delay: 0.3 }}
      >
        <span className="absolute left-2 top-[8%] z-20 -rotate-[8deg] font-[family-name:var(--font-hand)] text-[30px] font-bold leading-[1.05] text-[#389EFF]">
          spedizioni in
          <br />
          tutta Italia!
        </span>
        <div className="relative motion-safe:animate-[float_5.5s_ease-in-out_infinite] drop-shadow-[0_28px_28px_rgba(23,21,15,0.2)]">
          <Image
            src="/gabby-hero.png"
            alt="Gabby16Bit — il mascotte con la gabbianella"
            width={1200}
            height={1972}
            priority
            className="h-auto w-full object-contain object-bottom"
          />
        </div>
      </motion.div>

      {/* Contenuto: titolo in alto, sottotitolo + CTA in basso a sinistra */}
      <motion.div
        className="relative z-20 mx-auto flex min-h-[78vh] lg:min-h-[82vh] max-w-[1680px] flex-col px-6 sm:px-10 lg:px-12 pt-12 pb-14 lg:pt-14 lg:pb-16"
        variants={textContainer}
        initial="hidden"
        animate={introDone ? "visible" : "hidden"}
      >
        <motion.h1
          variants={letterContainer}
          className="max-w-full text-[clamp(3.3rem,11.8vw,9.4rem)] lg:text-[clamp(2.5rem,8.8vw,9.4rem)] font-[family-name:var(--font-display)] font-extrabold leading-[0.92] tracking-[-0.035em]"
        >
          {TITLE_LINES.map((line, li) => (
            <div key={li} className="whitespace-nowrap">
              {line.split(" ").map((word, wi) => (
                <span
                  key={wi}
                  className="inline-block"
                  style={{ marginRight: "0.22em" }}
                >
                  {word.split("").map((char, ci) => (
                    <span
                      key={ci}
                      className="inline-block overflow-hidden align-top pt-[0.18em] -mt-[0.18em] pb-[0.28em] -mb-[0.28em] pr-[0.08em] -mr-[0.08em]"
                    >
                      <motion.span
                        variants={letterReveal}
                        className="inline-block"
                      >
                        {char}
                      </motion.span>
                    </span>
                  ))}
                </span>
              ))}
            </div>
          ))}
        </motion.h1>

        <motion.div variants={textItem} className="mt-8 max-w-lg lg:mt-10">
          <p className="text-[18.5px] font-medium leading-relaxed text-[#2a271e]">
            Felpe, magliette e accessori dal mondo di Gabby16Bit. Nuovi drop
            ogni mese, spediti dritti a casa tua.
          </p>
          {!isLoggedIn && (
            <a
              href="/login"
              className="group relative mt-6 inline-flex items-center gap-2 overflow-hidden rounded-full border-2 border-[#17150f] bg-[#389EFF] px-9 py-5 text-[18px] font-bold text-white shadow-[4px_4px_0_0_#17150f] transition-all duration-200 ease-out hover:-translate-y-1 hover:rotate-1 hover:shadow-[7px_7px_0_0_#17150f] active:translate-y-0 active:rotate-0 active:shadow-[1px_1px_0_0_#17150f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#17150f] focus-visible:outline-offset-2"
            >
              Accedi / Registrati
              <span
                aria-hidden
                className="transition-transform group-hover:translate-x-1"
              >
                <FiArrowRight />
              </span>
            </a>
          )}
        </motion.div>
      </motion.div>
    </section>
  );
}
