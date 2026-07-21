"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { FiArrowRight, FiMinus, FiPlus, FiTrash2, FiX } from "react-icons/fi";
import { useCart } from "./CartProvider";

function formatPrice(amount: string, currencyCode: string) {
  const value = Number(amount);
  try {
    return new Intl.NumberFormat("it-IT", {
      style: "currency",
      currency: currencyCode,
    }).format(value);
  } catch {
    return `${amount} ${currencyCode}`;
  }
}

export default function CartDrawer() {
  const { cart, loading, isOpen, closeCart, updateItem, removeItem } = useCart();
  const lines = cart?.lines.edges.map((e) => e.node) ?? [];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            aria-hidden
            onClick={closeCart}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[1000] bg-[#17150f]/50 backdrop-blur-[2px]"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Carrello"
            initial={{ x: "100%" }}
            animate={{ x: "0%" }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 32 }}
            className="fixed right-0 top-0 z-[1001] flex h-full w-full max-w-[440px] flex-col border-l-[3px] border-[#17150f] bg-white"
          >
            <div className="flex items-center justify-between border-b-2 border-[#17150f] bg-[#ffd100] px-6 py-5">
              <h2 className="font-[family-name:var(--font-display)] text-[22px] font-extrabold text-[#17150f]">
                Il tuo carrello
              </h2>
              <button
                type="button"
                onClick={closeCart}
                aria-label="Chiudi carrello"
                className="grid h-10 w-10 place-items-center rounded-full border-2 border-[#17150f] bg-white transition-transform hover:-translate-y-0.5 hover:bg-[#17150f] hover:text-[#ffd100]"
              >
                <FiX size={19} aria-hidden />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6">
              {lines.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center gap-4 text-center">
                  <p className="text-[16px] font-medium text-[#4a463c]">
                    Il carrello è vuoto. Ora di rimediare.
                  </p>
                  <a
                    href="/shop"
                    onClick={closeCart}
                    className="inline-flex items-center gap-2 rounded-full border-2 border-[#17150f] bg-[#389EFF] px-6 py-3 text-[15px] font-bold text-white shadow-[3px_3px_0_0_#17150f] transition-all hover:-translate-y-0.5 hover:shadow-[5px_5px_0_0_#17150f]"
                  >
                    Vai allo shop <FiArrowRight aria-hidden />
                  </a>
                </div>
              ) : (
                <ul className="space-y-4">
                  {lines.map((line) => (
                    <li
                      key={line.id}
                      className="flex gap-4 rounded-[20px] border-2 border-[#17150f] bg-[#fff7dc] p-3"
                    >
                      <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-[14px] border-2 border-[#17150f] bg-white">
                        {line.merchandise.image && (
                          <Image
                            src={line.merchandise.image.url}
                            alt={line.merchandise.image.altText ?? line.merchandise.product.title}
                            fill
                            className="object-cover"
                          />
                        )}
                      </div>

                      <div className="flex flex-1 flex-col justify-between">
                        <div>
                          <p className="text-[14.5px] font-bold leading-tight text-[#17150f]">
                            {line.merchandise.product.title}
                          </p>
                          <p className="text-[12.5px] text-[#6f6a5f]">
                            {line.merchandise.title}
                          </p>
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2 rounded-full border-2 border-[#17150f] bg-white px-1">
                            <button
                              type="button"
                              disabled={loading}
                              onClick={() => updateItem(line.id, Math.max(0, line.quantity - 1))}
                              aria-label="Diminuisci quantità"
                              className="grid h-7 w-7 place-items-center rounded-full hover:bg-[#ffd100]"
                            >
                              <FiMinus size={13} aria-hidden />
                            </button>
                            <span className="min-w-[1.2rem] text-center text-[13.5px] font-bold">
                              {line.quantity}
                            </span>
                            <button
                              type="button"
                              disabled={loading}
                              onClick={() => updateItem(line.id, line.quantity + 1)}
                              aria-label="Aumenta quantità"
                              className="grid h-7 w-7 place-items-center rounded-full hover:bg-[#ffd100]"
                            >
                              <FiPlus size={13} aria-hidden />
                            </button>
                          </div>

                          <span className="text-[14px] font-bold text-[#17150f]">
                            {formatPrice(
                              line.cost.totalAmount.amount,
                              line.cost.totalAmount.currencyCode
                            )}
                          </span>
                        </div>
                      </div>

                      <button
                        type="button"
                        disabled={loading}
                        onClick={() => removeItem(line.id)}
                        aria-label="Rimuovi dal carrello"
                        className="self-start text-[#6f6a5f] hover:text-[#8c2f1f]"
                      >
                        <FiTrash2 size={16} aria-hidden />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {cart && lines.length > 0 && (
              <div className="border-t-2 border-[#17150f] bg-white px-6 py-6">
                <div className="mb-4 flex items-center justify-between text-[16px] font-bold text-[#17150f]">
                  <span>Subtotale</span>
                  <span>
                    {formatPrice(
                      cart.cost.subtotalAmount.amount,
                      cart.cost.subtotalAmount.currencyCode
                    )}
                  </span>
                </div>
                <a
                  href={cart.checkoutUrl}
                  className="flex w-full items-center justify-center gap-2 rounded-full border-2 border-[#17150f] bg-[#389EFF] px-6 py-4 text-[16px] font-bold text-white shadow-[4px_4px_0_0_#17150f] transition-all duration-200 ease-out hover:-translate-y-1 hover:shadow-[7px_7px_0_0_#17150f] active:translate-y-0 active:shadow-[1px_1px_0_0_#17150f]"
                >
                  Vai al checkout
                  <FiArrowRight aria-hidden />
                </a>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
