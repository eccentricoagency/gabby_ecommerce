"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  FiArrowRight,
  FiCheck,
  FiChevronLeft,
  FiChevronRight,
  FiShoppingBag,
} from "react-icons/fi";
import type { ProductListItem } from "@/lib/shopify/storefront";
import { useCart } from "./CartProvider";

const TAGS = ["Bestseller", "Nuovo", "In arrivo"];

function formatPrice(amount: string, currencyCode: string) {
  try {
    return new Intl.NumberFormat("it-IT", {
      style: "currency",
      currency: currencyCode,
    }).format(Number(amount));
  } catch {
    return `${amount} ${currencyCode}`;
  }
}

export default function ShopHeroCarousel({
  products,
}: {
  products: ProductListItem[];
}) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const { addItem, loading } = useCart();
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  useEffect(() => {
    if (paused || products.length <= 1) return;
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % products.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [paused, products.length]);

  async function handleAdd(product: ProductListItem) {
    const variant = product.variants.edges[0]?.node;
    if (!variant || !variant.availableForSale) return;
    await addItem(variant.id, 1);
    setJustAddedId(product.id);
    setTimeout(() => setJustAddedId(null), 1800);
  }

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative w-full overflow-hidden border-y-[4px] border-[#17150f] bg-white"
    >
      <div className="overflow-hidden">
        <motion.div
          className="flex"
          animate={{ x: `-${index * 100}%` }}
          transition={{ type: "spring", stiffness: 260, damping: 32 }}
        >
          {products.map((product, i) => {
            const variant = product.variants.edges[0]?.node;
            const inStock = variant?.availableForSale ?? false;
            const price = product.priceRange.minVariantPrice;
            const compareAt = product.compareAtPriceRange.maxVariantPrice;
            const onSale = Number(compareAt.amount) > Number(price.amount);
            const justAdded = justAddedId === product.id;

            return (
              <div
                key={product.id}
                className="grid min-h-[520px] w-full shrink-0 lg:min-h-[64vh]"
              >
                <div className="mx-auto grid w-full max-w-[1360px] grid-cols-1 items-center gap-4 px-16 py-10 sm:px-20 lg:grid-cols-2 lg:gap-6 lg:px-24 lg:py-0 xl:px-28">
                  <div className="order-2 flex flex-col justify-center lg:order-1">
                    <span className="inline-block w-fit rounded-full border-2 border-[#17150f] bg-[#ffd100] px-3.5 py-1 text-[12px] font-bold uppercase tracking-[0.06em]">
                      {TAGS[i % TAGS.length]}
                    </span>
                    <h2 className="mt-4 font-[family-name:var(--font-display)] text-[clamp(1.8rem,3.6vw,3rem)] font-extrabold leading-[1] tracking-[-0.015em]">
                      {product.title}
                    </h2>
                    <div className="mt-3 flex items-center gap-2.5">
                      <span className="text-[20px] font-bold text-[#17150f]">
                        {formatPrice(price.amount, price.currencyCode)}
                      </span>
                      {onSale && (
                        <span className="text-[14.5px] font-medium text-[#6f6a5f] line-through">
                          {formatPrice(
                            compareAt.amount,
                            compareAt.currencyCode
                          )}
                        </span>
                      )}
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => handleAdd(product)}
                        disabled={!inStock || loading}
                        className="inline-flex items-center gap-2 rounded-full border-2 border-[#17150f] bg-[#389EFF] px-5 py-3 text-[14.5px] font-bold text-white shadow-[3px_3px_0_0_#17150f] transition-all duration-200 ease-out hover:-translate-y-0.5 hover:shadow-[5px_5px_0_0_#17150f] active:translate-y-0 active:shadow-[1px_1px_0_0_#17150f] disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        {justAdded ? (
                          <>
                            <FiCheck aria-hidden /> Aggiunto
                          </>
                        ) : (
                          <>
                            <FiShoppingBag aria-hidden />
                            {inStock ? "Aggiungi al carrello" : "Esaurito"}
                          </>
                        )}
                      </button>
                      <a
                        href={`/shop/${product.handle}`}
                        className="inline-flex items-center gap-2 rounded-full border-2 border-[#17150f] bg-white px-5 py-3 text-[14.5px] font-bold text-[#17150f] transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-[#17150f] hover:text-[#ffd100]"
                      >
                        Dettagli <FiArrowRight aria-hidden />
                      </a>
                    </div>
                  </div>

                  <div className="relative order-1 aspect-square lg:order-2">
                    {product.featuredImage && (
                      <div className="absolute inset-8 sm:inset-10">
                        <Image
                          src={product.featuredImage.url}
                          alt={product.featuredImage.altText ?? product.title}
                          fill
                          sizes="(min-width: 1024px) 32vw, 70vw"
                          className="object-contain"
                          priority={i === 0}
                        />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </motion.div>
      </div>

      {products.length > 1 && (
        <>
          <button
            type="button"
            onClick={() =>
              setIndex((i) => (i - 1 + products.length) % products.length)
            }
            aria-label="Prodotto precedente"
            className="absolute left-4 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full border-2 border-[#17150f] bg-white shadow-[3px_3px_0_0_#17150f] transition-all hover:-translate-y-[calc(50%+2px)] sm:grid sm:left-8 lg:left-14 xl:left-20"
          >
            <FiChevronLeft size={20} aria-hidden />
          </button>
          <button
            type="button"
            onClick={() => setIndex((i) => (i + 1) % products.length)}
            aria-label="Prodotto successivo"
            className="absolute right-4 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full border-2 border-[#17150f] bg-white shadow-[3px_3px_0_0_#17150f] transition-all hover:-translate-y-[calc(50%+2px)] sm:grid sm:right-8 lg:right-14 xl:right-20"
          >
            <FiChevronRight size={20} aria-hidden />
          </button>

          <div className="absolute bottom-5 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2">
            {products.map((p, i) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Vai al prodotto ${i + 1}`}
                className={`h-2.5 rounded-full border-2 border-[#17150f] transition-all duration-200 ${
                  i === index ? "w-7 bg-[#17150f]" : "w-2.5 bg-white"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
