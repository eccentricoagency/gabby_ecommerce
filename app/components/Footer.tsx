import Image from "next/image";
import { FiArrowRight } from "react-icons/fi";
import { FaInstagram, FaTiktok } from "react-icons/fa6";
import { getProducts, type ProductListItem } from "@/lib/shopify/storefront";
import { funnelDisplay, funnelSans } from "../fonts/fonts";

export default async function Footer({
  isLoggedIn = false,
}: {
  isLoggedIn?: boolean;
}) {
  let products: ProductListItem[] = [];
  try {
    products = await getProducts(4);
  } catch {
    products = [];
  }

  const infoLinks = [
    { label: "Il mondo di Gabby", href: "/#mondo-di-gabby" },
    { label: "FAQ", href: "/#faq" },
    { label: "Resi e Rimborsi", href: "/resi-e-rimborsi" },
    { label: "Contatti", href: "/contatti" },
    {
      label: isLoggedIn ? "Il mio account" : "Accedi / Registrati",
      href: isLoggedIn ? "/account" : "/login",
    },
  ];

  return (
    <footer
      className={`${funnelDisplay.variable} ${funnelSans.variable} relative bg-[#ffd100] font-[family-name:var(--font-sans)] text-[#17150f]`}
    >
      <div className="mx-auto max-w-[1680px] px-6 sm:px-10 lg:px-12 pt-16 pb-8 lg:pt-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr]">
          {/* Brand + newsletter */}
          <div>
            <a
              href="/"
              aria-label="Gabby16Bit — home"
              className="group inline-flex items-center select-none"
            >
              <Image
                src="/logo-trimmed.png"
                alt="Gabby16Bit"
                width={1404}
                height={380}
                className="h-8 w-auto transition-transform group-hover:-translate-y-0.5"
              />
            </a>

            <p className="mt-4 max-w-xs text-[14.5px] leading-relaxed text-[#3a3626]">
              Il pixel fuori dallo schermo. Nuovi drop ogni mese, spediti in
              tutta Italia.
            </p>

            <form className="mt-6 flex max-w-sm items-center gap-2">
              <input
                type="email"
                required
                placeholder="La tua email"
                className="w-full rounded-full border-2 border-[#17150f] bg-white/70 px-4 py-3 text-[14px] font-medium placeholder:text-[#6f6a5f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#389EFF] focus-visible:outline-offset-2"
              />
              <button
                type="submit"
                aria-label="Iscriviti alla newsletter"
                className="grid h-11 w-11 shrink-0 place-items-center rounded-full border-2 border-[#17150f] bg-[#17150f] text-[#ffd100] transition-transform hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#389EFF] focus-visible:outline-offset-2"
              >
                <FiArrowRight size={18} aria-hidden />
              </button>
            </form>
          </div>

          {/* Link shop: prodotti veri, sempre in sync con Shopify */}
          <div>
            <h3 className="text-[13px] font-bold uppercase tracking-[0.08em] text-[#6f6a5f]">
              Shop
            </h3>
            <ul className="mt-4 space-y-2.5">
              {products.map((p) => (
                <li key={p.id}>
                  <a
                    href={`/shop/${p.handle}`}
                    className="text-[15px] font-semibold hover:underline"
                  >
                    {p.title}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="/shop"
                  className="text-[15px] font-semibold hover:underline"
                >
                  Vedi tutto →
                </a>
              </li>
            </ul>
          </div>

          {/* Link info */}
          <div>
            <h3 className="text-[13px] font-bold uppercase tracking-[0.08em] text-[#6f6a5f]">
              Info
            </h3>
            <ul className="mt-4 space-y-2.5">
              {infoLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-[15px] font-semibold hover:underline"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-[13px] font-bold uppercase tracking-[0.08em] text-[#6f6a5f]">
              Seguici
            </h3>
            <div className="mt-4 flex items-center gap-2">
              <a
                href="https://instagram.com"
                aria-label="Instagram"
                className="grid h-11 w-11 place-items-center rounded-full bg-[#17150f] text-[#ffd100] transition-transform hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#389EFF] focus-visible:outline-offset-2"
              >
                <FaInstagram size={17} />
              </a>
              <a
                href="https://tiktok.com"
                aria-label="TikTok"
                className="grid h-11 w-11 place-items-center rounded-full bg-[#17150f] text-[#ffd100] transition-transform hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#389EFF] focus-visible:outline-offset-2"
              >
                <FaTiktok size={16} />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center gap-4 border-t-[3px] border-dashed border-[#17150f]/20 pt-6 text-[12.5px] font-semibold text-[#6f6a5f] sm:flex-row sm:justify-between">
          <span>© {new Date().getFullYear()} Gabby16Bit. Tutti i diritti riservati.</span>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
            <a href="/termini" className="hover:text-[#17150f] hover:underline">
              Termini e Condizioni
            </a>
            <a href="/privacy" className="hover:text-[#17150f] hover:underline">
              Privacy Policy
            </a>
            <a
              href="/cookie-policy"
              className="hover:text-[#17150f] hover:underline"
            >
              Cookie Policy
            </a>
            <a
              href="/resi-e-rimborsi"
              className="hover:text-[#17150f] hover:underline"
            >
              Resi e Rimborsi
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
