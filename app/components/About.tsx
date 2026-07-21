"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { FaInstagram, FaTiktok, FaYoutube } from "react-icons/fa6";
import { caveat, funnelDisplay, funnelSans } from "../fonts/fonts";

const HEADING_WORDS = "Benvenuto nel mondo di Gabby16Bit".split(" ");

const STATS = [
  { value: "10+", label: "Anni di attività" },
  { value: "3M+", label: "Iscritti al canale" },
  { value: "∞", label: "Sfide e creatività" },
];

const SOCIALS = [
  { label: "YouTube", href: "https://youtube.com", icon: "youtube" },
  { label: "Instagram", href: "https://instagram.com", icon: "instagram" },
  { label: "TikTok", href: "https://tiktok.com", icon: "tiktok" },
] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 36 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] as const },
  },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.13, delayChildren: 0.05 } },
};

const flipContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
};

const flipWord = {
  hidden: { rotateX: 90, opacity: 0, y: 24 },
  visible: {
    rotateX: 0,
    opacity: 1,
    y: 0,
    transition: { type: "spring" as const, stiffness: 200, damping: 16 },
  },
};

const popIn = {
  hidden: { opacity: 0, scale: 0.6, y: 20 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: "spring" as const, stiffness: 260, damping: 18 },
  },
};

const gabbianoVariant = {
  hidden: { opacity: 0, scale: 0.5, rotate: -20, x: 40 },
  visible: {
    opacity: 1,
    scale: 1,
    rotate: 0,
    x: 0,
    transition: {
      type: "spring" as const,
      stiffness: 140,
      damping: 14,
      delay: 0.25,
    },
  },
};

const badgeVariant = {
  hidden: { opacity: 0, scale: 0.5, rotate: -6 },
  visible: {
    opacity: 1,
    scale: 1,
    rotate: -6,
    transition: {
      type: "spring" as const,
      stiffness: 260,
      damping: 16,
      delay: 0.55,
    },
  },
};

function SocialIconGlyph({ icon }: { icon: string }) {
  if (icon === "instagram") return <FaInstagram size={19} aria-hidden />;
  if (icon === "tiktok") return <FaTiktok size={18} aria-hidden />;
  return <FaYoutube size={21} aria-hidden />;
}

export default function About() {
  return (
    <section
      id="mondo-di-gabby"
      className={`${funnelDisplay.variable} ${funnelSans.variable} ${caveat.variable} relative overflow-hidden bg-white font-[family-name:var(--font-sans)] text-[#17150f]`}
    >
      <div className="mx-auto max-w-[1680px] px-6 sm:px-10 lg:px-12 py-20 lg:py-28">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:items-center">
          {/* Testo */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <motion.span
              variants={fadeUp}
              className="inline-block rounded-full border-2 border-[#17150f] bg-[#ffd100] px-4 py-1.5 text-[13px] font-bold uppercase tracking-[0.08em]"
            >
              Chi è Gabby16Bit
            </motion.span>

            <motion.h2
              variants={flipContainer}
              style={{ perspective: 900 }}
              className="mt-5 font-[family-name:var(--font-display)] text-[clamp(3rem,6.4vw,5.4rem)] font-extrabold leading-[0.96] tracking-[-0.02em]"
            >
              {HEADING_WORDS.map((w, i) => (
                <motion.span
                  key={i}
                  variants={flipWord}
                  className="inline-block"
                  style={{ marginRight: "0.24em", transformOrigin: "50% 100%" }}
                >
                  {w}
                </motion.span>
              ))}
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="mt-6 max-w-lg text-[17px] leading-relaxed text-[#4a463c]"
            >
              Youtuber in attività da più di 10 anni e con oltre 3 milioni di
              iscritti, Gabby16Bit ha costruito — con uno stile unico e
              un&apos;energia contagiosa — una community di appassionati che
              lo segue tra sfide, gameplay e tanta creatività, diventando un
              punto di riferimento per il mondo YouTube.
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="mt-6 max-w-lg rounded-[22px] border-2 border-[#17150f] bg-[#fff7dc] p-5 sm:p-6"
            >
              <p className="font-[family-name:var(--font-display)] text-[19px] font-bold leading-snug text-[#17150f] sm:text-[21px]">
                Perché nasce il merch? Per portare quella stessa energia fuori
                dallo schermo.
              </p>
              <p className="mt-2.5 text-[15.5px] leading-relaxed text-[#4a463c]">
                Ogni felpa, maglietta e accessorio è un pezzo di community:
                pensato per chi guarda i video, ride alle sfide e vuole farne
                parte sul serio — non solo da spettatore, ma da protagonista
                della crew.
              </p>
            </motion.div>

            {/* Social */}
            <motion.div variants={fadeUp} className="mt-9 flex items-center gap-3">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="grid h-12 w-12 place-items-center rounded-full border-2 border-[#17150f] bg-[#17150f] text-[#ffd100] transition-all duration-200 ease-out hover:-translate-y-1 hover:rotate-6 hover:bg-[#389EFF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#389EFF] focus-visible:outline-offset-2"
                >
                  <SocialIconGlyph icon={s.icon} />
                </a>
              ))}
            </motion.div>
          </motion.div>

          {/* Visuale: badge rotante + gabbianella + statistiche */}
          <div className="flex flex-col items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              className="relative mx-auto flex aspect-square w-[78%] max-w-[300px] items-center justify-center sm:w-[480px] sm:max-w-none lg:w-[560px] lg:max-w-none"
            >
              <motion.div
                variants={popIn}
                className="absolute inset-0 overflow-hidden rounded-full border-[6px] border-[#17150f] shadow-[10px_10px_0_0_#17150f]"
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
                  className="relative h-full w-full"
                >
                  <Image
                    src="/about/about.png"
                    alt=""
                    fill
                    aria-hidden
                    className="object-cover"
                  />
                </motion.div>
              </motion.div>

              <motion.div variants={gabbianoVariant} className="relative z-10 w-[74%]">
                <div className="motion-safe:animate-[float_5.5s_ease-in-out_infinite] drop-shadow-[0_24px_24px_rgba(23,21,15,0.25)]">
                  <Image
                    src="/about/gabbiano.png"
                    alt="La gabbianella di Gabby16Bit"
                    width={1000}
                    height={966}
                    className="h-auto w-full object-contain"
                  />
                </div>
              </motion.div>

              <motion.span
                variants={badgeVariant}
                className="absolute -bottom-2 left-0 z-20 rounded-full border-2 border-[#17150f] bg-[#389EFF] px-4 py-2 font-[family-name:var(--font-hand)] text-[20px] font-bold text-white shadow-[3px_3px_0_0_#17150f] sm:left-2"
              >
                3M+ di crew!
              </motion.span>
            </motion.div>

            {/* Statistiche */}
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              className="mt-10 grid w-full max-w-[460px] grid-cols-3 gap-3 sm:gap-4"
            >
              {STATS.map((s) => (
                <motion.div
                  key={s.label}
                  variants={popIn}
                  className="rounded-[22px] border-2 border-[#17150f] bg-[#fff7dc] p-4 text-center sm:p-5"
                >
                  <div className="font-[family-name:var(--font-display)] text-[clamp(1.6rem,3vw,2.3rem)] font-extrabold text-[#389EFF]">
                    {s.value}
                  </div>
                  <div className="mt-1.5 text-[11px] font-semibold uppercase tracking-[0.04em] text-[#6f6a5f] sm:text-[12px]">
                    {s.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
