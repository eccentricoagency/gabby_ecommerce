"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiPlus } from "react-icons/fi";
import { funnelDisplay, funnelSans } from "../fonts/fonts";

const FAQS = [
  {
    q: "Quanto tempo impiegano le spedizioni?",
    a: "Le spedizioni in Italia arrivano in genere in 2-4 giorni lavorativi. Sopra i 49€ la spedizione è sempre gratuita, sotto i 49€ un piccolo contributo viene calcolato al checkout.",
  },
  {
    q: "Posso restituire o cambiare un capo?",
    a: "Certo. Hai 30 giorni di tempo dalla consegna per reso o cambio taglia gratuito: basta che il capo non sia stato lavato o indossato, con etichette ancora attaccate.",
  },
  {
    q: "Che taglie sono disponibili?",
    a: "Felpe e t-shirt vanno dalla S alla XXL con vestibilità oversize: se sei in dubbio tra due taglie, ti consigliamo di prendere quella più piccola. Ogni pagina prodotto ha una guida taglie dedicata.",
  },
  {
    q: "Quali metodi di pagamento accettate?",
    a: "Carta di credito/debito, PayPal, Apple Pay e Google Pay. Tutti i pagamenti sono gestiti in modo sicuro tramite Shopify.",
  },
  {
    q: "Come faccio a tracciare il mio ordine?",
    a: "Appena il pacco parte ricevi un'email con il link di tracking. Puoi seguire lo stato della spedizione in tempo reale fino alla consegna.",
  },
  {
    q: "Uscite con nuovi drop regolarmente?",
    a: "Sì, ogni mese arriva un nuovo drop limitato. Segui i canali social di Gabby16Bit o iscriviti alla newsletter qui sotto per non perderti l'uscita.",
  },
];

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section
      id="faq"
      className={`${funnelDisplay.variable} ${funnelSans.variable} bg-white font-[family-name:var(--font-sans)] text-[#17150f]`}
    >
      <div className="mx-auto max-w-[1000px] px-6 sm:px-10 lg:px-12 py-20 lg:py-28">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-block rounded-full border-2 border-[#17150f] bg-[#ffd100] px-4 py-1.5 text-[13px] font-bold uppercase tracking-[0.08em]">
            Domande frequenti
          </span>
          <h2 className="mt-5 font-[family-name:var(--font-display)] text-[clamp(2.5rem,5.8vw,3.9rem)] font-extrabold leading-[0.98] tracking-[-0.02em]">
            Hai dubbi? Ci pensiamo noi
          </h2>
          <p className="mt-4 text-[17px] text-[#4a463c]">
            Tutto quello che c&apos;è da sapere su spedizioni, resi e taglie.
          </p>
        </motion.div>

        <div className="mt-12 space-y-4">
          {FAQS.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <motion.div
                key={item.q}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.5,
                  ease: [0.16, 1, 0.3, 1],
                  delay: i * 0.06,
                }}
                className="overflow-hidden rounded-[20px] border-2 border-[#17150f] bg-[#fff7dc]"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#389EFF] focus-visible:outline-offset-2"
                >
                  <span className="font-[family-name:var(--font-display)] text-[16.5px] font-bold sm:text-[18px]">
                    {item.q}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                    className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#17150f] text-[#ffd100]"
                  >
                    <FiPlus size={16} aria-hidden />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-6 text-[15px] leading-relaxed text-[#4a463c]">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
