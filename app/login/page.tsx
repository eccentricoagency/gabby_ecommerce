// app/login/page.tsx
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import { caveat, funnelDisplay, funnelSans } from "../fonts/fonts";

// Messaggi in italiano per i possibili errori restituiti dal callback OAuth
const ERROR_MESSAGES: Record<string, string> = {
  invalid_state: "La sessione di accesso non è valida o è scaduta. Riprova.",
  token_exchange: "Non siamo riusciti a completare l'accesso. Riprova tra poco.",
  login_required: "Devi effettuare l'accesso per continuare.",
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; returnTo?: string }>;
}) {
  const params = await searchParams;

  const errorMessage = params.error
    ? ERROR_MESSAGES[params.error] ?? "Si è verificato un problema. Riprova."
    : null;

  // Se vuoi riportare il cliente dove si trovava prima del login,
  // passa returnTo alla route di login (va poi propagato fino al callback).
  const loginHref = params.returnTo
    ? `/auth/login?returnTo=${encodeURIComponent(params.returnTo)}`
    : "/auth/login";

  return (
    <main
      className={`${funnelDisplay.variable} ${funnelSans.variable} ${caveat.variable} relative flex-1 overflow-hidden flex flex-col items-center justify-center gap-7 p-6 py-16 bg-[#ffd100] font-[family-name:var(--font-sans)] text-[#17150f]`}
    >
      {/* Blob decorativi, coerenti con la hero */}
      <div
        aria-hidden
        className="absolute -z-10 -left-32 -top-32 h-[52vh] w-[52vh] rounded-full bg-[#ffe368] opacity-70 blur-[100px]"
      />
      <div
        aria-hidden
        className="absolute -z-10 -right-32 -bottom-32 h-[52vh] w-[52vh] rounded-full bg-[#ffe368] opacity-60 blur-[100px]"
      />

      <div className="w-full max-w-[440px] bg-white border-[3px] border-[#17150f] rounded-[28px] overflow-hidden shadow-[8px_8px_0_0_#17150f]">
        <div className="px-7 pt-8 pb-7 sm:px-8">
          <span className="inline-block rounded-full border-2 border-[#17150f] bg-[#ffd40d] px-3 py-1 text-[12px] font-bold uppercase tracking-[0.08em] mb-4">
            Accesso cliente
          </span>

          <h1 className="font-[family-name:var(--font-display)] text-[30px] font-extrabold tracking-[-0.02em] mb-2.5">
            Il tuo account
          </h1>
          <p className="text-[15px] leading-relaxed text-[#4a4636] mb-6">
            Accedi o crea un account per vedere i tuoi ordini, salvare gli
            indirizzi e velocizzare il checkout.
          </p>

          {errorMessage && (
            <div
              role="alert"
              className="text-[13.5px] leading-relaxed font-medium bg-[#ffe0d9] text-[#8c2f1f] border-2 border-[#8c2f1f]/25 rounded-2xl px-4 py-3 mb-5"
            >
              {errorMessage}
            </div>
          )}

          <a
            href={loginHref}
            className="group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-full border-2 border-[#17150f] bg-[#389EFF] px-6 py-4 text-[16px] font-bold text-white shadow-[4px_4px_0_0_#17150f] transition-all duration-200 ease-out hover:-translate-y-1 hover:rotate-1 hover:shadow-[7px_7px_0_0_#17150f] active:translate-y-0 active:rotate-0 active:shadow-[1px_1px_0_0_#17150f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#17150f] focus-visible:outline-offset-2"
          >
            Continua con email
            <span
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:translate-x-1"
            >
              <FiArrowRight />
            </span>
          </a>

          <p className="text-[13px] leading-relaxed text-[#6f6a5f] mt-4">
            Non serve una password: ti invieremo un codice di accesso monouso
            via email. Se non hai ancora un account, ne creiamo uno
            automaticamente.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 border-t-2 border-dashed border-[#17150f]/15 bg-[#fff7dc] px-7 py-4 sm:px-8 text-[11px] font-bold uppercase tracking-[0.08em] text-[#6f6a5f]">
          <span>Sicuro</span>
          <span aria-hidden="true">·</span>
          <span>Senza password</span>
          <span aria-hidden="true">·</span>
          <span>Shopify</span>
        </div>
      </div>

      <a
        href="/"
        className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#17150f]/70 hover:text-[#17150f] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#389EFF] focus-visible:outline-offset-2"
      >
        <FiArrowLeft aria-hidden /> Torna al negozio
      </a>
    </main>
  );
}
