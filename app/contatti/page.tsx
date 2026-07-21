// app/contatti/page.tsx
import { FiInstagram, FiMail } from "react-icons/fi";
import { FaInstagram, FaTiktok, FaYoutube } from "react-icons/fa6";
import { funnelDisplay, funnelSans } from "../fonts/fonts";

const CONTACTS = [
  {
    icon: FiMail,
    label: "Email",
    value: "info@gabby16bit.com",
    href: "mailto:info@gabby16bit.com",
    desc: "Per ordini, resi o qualsiasi domanda. Rispondiamo di solito entro 24-48h.",
  },
  {
    icon: FaInstagram,
    label: "Instagram",
    value: "@gabby16bit",
    href: "https://instagram.com",
    desc: "DM aperti per domande veloci o per farci vedere i tuoi fit.",
  },
  {
    icon: FaTiktok,
    label: "TikTok",
    value: "@gabby16bit",
    href: "https://tiktok.com",
    desc: "Nuovi drop, dietro le quinte e contenuti della crew.",
  },
];

export default function ContattiPage() {
  return (
    <main
      className={`${funnelDisplay.variable} ${funnelSans.variable} bg-white font-[family-name:var(--font-sans)] text-[#17150f]`}
    >
      <section className="relative overflow-hidden bg-white">
        <div
          aria-hidden
          className="absolute -z-10 -left-32 -top-32 h-[50vh] w-[50vh] rounded-full bg-[#ffe368] opacity-40 blur-[100px]"
        />
        <div
          aria-hidden
          className="absolute -z-10 -right-32 top-10 h-[45vh] w-[45vh] rounded-full bg-[#cdeaff] opacity-50 blur-[100px]"
        />
        <div className="mx-auto max-w-[900px] px-6 sm:px-10 lg:px-12 pt-16 pb-6 lg:pt-20 text-center">
          <span className="inline-block rounded-full border-2 border-[#17150f] bg-[#ffd100] px-4 py-1.5 text-[13px] font-bold uppercase tracking-[0.08em] mb-5">
            Contatti
          </span>
          <h1 className="font-[family-name:var(--font-display)] text-[clamp(2.4rem,5.5vw,4.2rem)] font-extrabold leading-[0.98] tracking-[-0.02em]">
            Parliamone
          </h1>
          <p className="mx-auto mt-5 max-w-lg text-[17px] text-[#3a3626] sm:text-[18px]">
            Domande su un ordine, su una taglia o vuoi solo dirci ciao?
            Scegli il canale che preferisci.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[900px] px-6 sm:px-10 lg:px-12 py-12 lg:py-16">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
          {CONTACTS.map(({ icon: Icon, label, value, href, desc }) => (
            <a
              key={label}
              href={href}
              className="group flex flex-col rounded-[24px] border-2 border-[#17150f] bg-[#fff7dc] p-6 shadow-[4px_4px_0_0_#17150f] transition-all duration-200 ease-out hover:-translate-y-1 hover:shadow-[7px_7px_0_0_#17150f]"
            >
              <span className="grid h-11 w-11 place-items-center rounded-full bg-[#17150f] text-[#ffd100] transition-transform duration-200 group-hover:rotate-6">
                <Icon size={18} aria-hidden />
              </span>
              <span className="mt-4 text-[13px] font-bold uppercase tracking-[0.06em] text-[#6f6a5f]">
                {label}
              </span>
              <span className="mt-1 text-[16px] font-extrabold text-[#17150f]">
                {value}
              </span>
              <span className="mt-2 text-[13.5px] leading-relaxed text-[#4a463c]">
                {desc}
              </span>
            </a>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center gap-3 rounded-[24px] border-2 border-dashed border-[#17150f]/25 bg-[#fafaf7] p-8 text-center sm:flex-row sm:justify-between sm:text-left">
          <div className="flex items-center gap-3">
            <FiInstagram
              size={22}
              className="hidden shrink-0 text-[#17150f]/40 sm:block"
              aria-hidden
            />
            <p className="text-[14.5px] text-[#4a463c]">
              Domande su spedizioni, resi o taglie? Probabilmente abbiamo già
              risposto nelle FAQ.
            </p>
          </div>
          <a
            href="/#faq"
            className="shrink-0 rounded-full border-2 border-[#17150f] bg-white px-5 py-2.5 text-[14px] font-bold text-[#17150f] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#17150f] hover:text-[#ffd100]"
          >
            Vai alle FAQ
          </a>
        </div>
      </div>
    </main>
  );
}
