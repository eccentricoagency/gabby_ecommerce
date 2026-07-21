import { funnelDisplay, funnelSans } from "../fonts/fonts";

export default function LegalLayout({
  eyebrow,
  title,
  updated,
  children,
}: {
  eyebrow: string;
  title: string;
  updated: string;
  children: React.ReactNode;
}) {
  return (
    <main
      className={`${funnelDisplay.variable} ${funnelSans.variable} bg-white font-[family-name:var(--font-sans)] text-[#17150f]`}
    >
      <section className="relative overflow-hidden bg-white">
        <div
          aria-hidden
          className="absolute -z-10 -left-32 -top-32 h-[40vh] w-[40vh] rounded-full bg-[#ffe368] opacity-30 blur-[100px]"
        />
        <div className="mx-auto max-w-[820px] px-6 pt-14 pb-6 text-center sm:px-10 lg:px-12 lg:pt-18">
          <span className="inline-block rounded-full border-2 border-[#17150f] bg-[#ffd100] px-4 py-1.5 text-[13px] font-bold uppercase tracking-[0.08em] mb-5">
            {eyebrow}
          </span>
          <h1 className="font-[family-name:var(--font-display)] text-[clamp(2rem,4.5vw,3.2rem)] font-extrabold leading-[1.02] tracking-[-0.02em]">
            {title}
          </h1>
          <p className="mt-4 text-[13.5px] font-semibold uppercase tracking-[0.05em] text-[#6f6a5f]">
            Ultimo aggiornamento: {updated}
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[820px] px-6 pb-20 pt-4 sm:px-10 lg:px-12 lg:pb-24">
        <div className="space-y-10 text-[15.5px] leading-relaxed text-[#4a463c] [&_h2]:font-[family-name:var(--font-display)] [&_h2]:text-[20px] [&_h2]:font-extrabold [&_h2]:text-[#17150f] [&_p]:mt-3 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-5 [&_li]:mt-1.5">
          {children}
        </div>

        <div className="mt-14 rounded-[20px] border-2 border-dashed border-[#17150f]/20 bg-[#fafaf7] p-6 text-center">
          <p className="text-[14.5px] text-[#4a463c]">
            Domande su questa pagina?{" "}
            <a
              href="/contatti"
              className="font-bold text-[#17150f] hover:underline"
            >
              Contattaci
            </a>{" "}
            quando vuoi.
          </p>
        </div>
      </div>
    </main>
  );
}
