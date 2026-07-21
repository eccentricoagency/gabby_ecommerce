"use client";

import { useState } from "react";
import Image from "next/image";
import {
  FiArrowRight,
  FiMenu,
  FiShoppingBag,
  FiUser,
  FiX,
} from "react-icons/fi";
import { FaInstagram, FaTiktok } from "react-icons/fa6";
import { funnelDisplay, funnelSans } from "../fonts/fonts";
import { useCart } from "./CartProvider";

const NAV_LINKS = [
  { label: "Shop", href: "/shop" },
  { label: "Il mondo di Gabby", href: "/#mondo-di-gabby" },
  { label: "FAQ", href: "/#faq" },
  { label: "Contatti", href: "/contatti" },
];

function Wordmark() {
  return (
    <a
      href="/"
      className="group inline-flex items-center select-none"
      aria-label="Gabby16Bit — home"
    >
      <Image
        src="/logo-trimmed.png"
        alt="Gabby16Bit"
        width={1404}
        height={380}
        priority
        className="h-8 w-auto transition-transform group-hover:-translate-y-0.5 sm:h-9"
      />
    </a>
  );
}

function SocialIcon({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      aria-label={label}
      className="grid place-items-center w-9 h-9 rounded-full bg-[#17150f] text-[#ffd100] transition-transform hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#389EFF] focus-visible:outline-offset-2"
    >
      {children}
    </a>
  );
}

function CartButton({ className = "" }: { className?: string }) {
  const { cart, openCart } = useCart();
  const count = cart?.totalQuantity ?? 0;

  return (
    <button
      type="button"
      onClick={openCart}
      aria-label="Apri carrello"
      className={`relative grid h-11 w-11 place-items-center rounded-full border-2 border-[#17150f] bg-white text-[#17150f] transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-[#17150f] hover:text-[#ffd100] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#389EFF] focus-visible:outline-offset-2 ${className}`}
    >
      <FiShoppingBag size={19} />
      {count > 0 && (
        <span className="absolute -right-1.5 -top-1.5 grid h-5 min-w-5 place-items-center rounded-full border-2 border-[#17150f] bg-[#389EFF] px-1 text-[10px] font-bold text-white">
          {count}
        </span>
      )}
    </button>
  );
}

export default function Navbar({
  isLoggedIn = false,
}: {
  isLoggedIn?: boolean;
}) {
  const [open, setOpen] = useState(false);

  return (
    <header
      className={`${funnelDisplay.variable} ${funnelSans.variable} sticky top-0 z-50 font-[family-name:var(--font-sans)]`}
    >
      {/* Barra annuncio arcade — disattivata su richiesta
      <div className="bg-[#17150f] text-[#ffd100] text-center text-[12.5px] font-semibold tracking-wide py-1.5 px-4">
        ★ SPEDIZIONE GRATIS DA 49€ &nbsp;·&nbsp; NUOVO DROP OGNI MESE ★
      </div>
      */}

      <nav className="bg-[#ffd100]/95 backdrop-blur shadow-[0_2px_0_rgba(23,21,15,0.06)]">
        <div className="mx-auto max-w-[1680px] px-6 sm:px-10 lg:px-12 h-24 flex items-center justify-between gap-4">
          <Wordmark />

          {/* Link centrali — desktop */}
          <ul className="hidden lg:flex items-center gap-3">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="group relative inline-flex items-center rounded-full border-2 border-[#17150f] bg-white/70 px-6 py-3 text-[16px] font-bold text-[#17150f] shadow-[3px_3px_0_0_#17150f] transition-all duration-200 ease-out hover:-translate-y-1 hover:-rotate-2 hover:bg-[#17150f] hover:text-[#ffd100] hover:shadow-[6px_6px_0_0_#389EFF] active:translate-y-0 active:rotate-0 active:shadow-[2px_2px_0_0_#389EFF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#389EFF] focus-visible:outline-offset-2"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Azioni destra — desktop */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href={isLoggedIn ? "/account" : "/login"}
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full border-2 border-[#17150f] bg-[#389EFF] px-7 py-3.5 text-[16px] font-bold text-white shadow-[4px_4px_0_0_#17150f] transition-all duration-200 ease-out hover:-translate-y-1 hover:rotate-1 hover:shadow-[7px_7px_0_0_#17150f] active:translate-y-0 active:rotate-0 active:shadow-[1px_1px_0_0_#17150f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#17150f] focus-visible:outline-offset-2"
            >
              {isLoggedIn ? (
                <FiUser size={17} aria-hidden />
              ) : null}
              {isLoggedIn ? "Il mio account" : "Accedi / Registrati"}
              <FiArrowRight
                size={17}
                aria-hidden
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </a>

            {isLoggedIn && <CartButton />}

            <div className="flex items-center gap-2">
              <SocialIcon href="https://instagram.com" label="Instagram">
                <FaInstagram size={16} />
              </SocialIcon>
              <SocialIcon href="https://tiktok.com" label="TikTok">
                <FaTiktok size={15} />
              </SocialIcon>
            </div>
          </div>

          {/* Azioni destra — mobile: carrello (solo se loggato) + toggle menu */}
          <div className="flex items-center gap-2 lg:hidden">
            {isLoggedIn && <CartButton />}
            <button
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Chiudi menu" : "Apri menu"}
              aria-expanded={open}
              className="grid place-items-center w-11 h-11 rounded-full bg-[#17150f] text-[#ffd100] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#389EFF] focus-visible:outline-offset-2"
            >
              {open ? <FiX size={20} /> : <FiMenu size={20} />}
            </button>
          </div>
        </div>

        {/* Pannello mobile */}
        {open && (
          <div className="lg:hidden border-t-[3px] border-[#17150f] bg-[#ffd100] px-4 py-4 space-y-2">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="block rounded-xl px-4 py-3 text-[16px] font-semibold text-[#17150f] bg-[#fff7dc]/70 hover:bg-[#fff7dc]"
              >
                {l.label}
              </a>
            ))}
            <a
              href={isLoggedIn ? "/account" : "/login"}
              className="flex items-center justify-center gap-2 rounded-xl bg-[#389EFF] px-4 py-3.5 text-[16px] font-bold text-white shadow-[3px_3px_0_0_#17150f]"
            >
              {isLoggedIn ? "Il mio account" : "Accedi / Registrati"}
              <FiArrowRight size={17} aria-hidden />
            </a>
          </div>
        )}
      </nav>
    </header>
  );
}
