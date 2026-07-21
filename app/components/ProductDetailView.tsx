"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { FiCheck, FiMinus, FiPlus, FiShoppingBag, FiZap } from "react-icons/fi";
import type { ProductDetail } from "@/lib/shopify/storefront";
import Accordion from "./Accordion";
import { useCart } from "./CartProvider";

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

export default function ProductDetailView({
  product,
}: {
  product: ProductDetail;
}) {
  const { addItem, loading } = useCart();
  const images = product.images.edges.map((e) => e.node);
  const variants = product.variants.edges.map((e) => e.node);

  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);
  const [buyingNow, setBuyingNow] = useState(false);
  const imageRefs = useRef<(HTMLDivElement | null)[]>([]);

  function scrollToImage(i: number) {
    imageRefs.current[i]?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  // Evidenzia nella colonna delle thumbnail la foto attualmente più visibile
  // mentre l'utente scrolla la galleria (comportamento "Zara-style").
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const mostVisible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (mostVisible) {
          const idx = imageRefs.current.findIndex((el) => el === mostVisible.target);
          if (idx >= 0) setActiveImage(idx);
        }
      },
      { threshold: [0.5] }
    );
    imageRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, [images.length]);

  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>(
    () => {
      const init: Record<string, string> = {};
      variants[0]?.selectedOptions.forEach((o) => {
        init[o.name] = o.value;
      });
      return init;
    }
  );

  const selectedVariant = useMemo(
    () =>
      variants.find((v) =>
        v.selectedOptions.every((o) => selectedOptions[o.name] === o.value)
      ) ?? variants[0],
    [variants, selectedOptions]
  );

  const inStock = selectedVariant?.availableForSale ?? false;
  const price = selectedVariant?.price ?? product.priceRange.minVariantPrice;
  const compareAt = selectedVariant?.compareAtPrice;
  const onSale = compareAt && Number(compareAt.amount) > Number(price.amount);

  function selectOption(name: string, value: string) {
    setSelectedOptions((prev) => {
      const next = { ...prev, [name]: value };
      const match = variants.find((v) =>
        v.selectedOptions.every((o) => next[o.name] === o.value)
      );
      if (match?.image) {
        const idx = images.findIndex((img) => img.url === match.image?.url);
        if (idx >= 0) scrollToImage(idx);
      }
      return next;
    });
  }

  async function handleAdd() {
    if (!selectedVariant || !inStock) return;
    await addItem(selectedVariant.id, quantity);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1800);
  }

  async function handleBuyNow() {
    if (!selectedVariant || !inStock || buyingNow) return;
    setBuyingNow(true);
    try {
      const updatedCart = await addItem(selectedVariant.id, quantity);
      if (updatedCart?.checkoutUrl) {
        window.location.href = updatedCart.checkoutUrl;
      } else {
        setBuyingNow(false);
      }
    } catch {
      setBuyingNow(false);
    }
  }

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-start lg:gap-16">
      {/* Galleria immagini: thumbnail a sinistra (desktop), foto impilate e scrollabili */}
      <div className="flex gap-3">
        {images.length > 1 && (
          <div className="hidden shrink-0 flex-col gap-3 lg:sticky lg:top-24 lg:flex lg:self-start">
            {images.map((img, i) => (
              <button
                key={img.url}
                type="button"
                onClick={() => scrollToImage(i)}
                aria-label={`Vai alla foto ${i + 1}`}
                className={`relative h-16 w-16 shrink-0 overflow-hidden rounded-[14px] border-2 bg-white transition-all ${
                  activeImage === i
                    ? "border-[#389EFF]"
                    : "border-[#17150f]/20 hover:border-[#17150f]"
                }`}
              >
                <Image
                  src={img.url}
                  alt={img.altText ?? `${product.title} ${i + 1}`}
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        )}

        <div className="flex flex-1 flex-col gap-4">
          {images.length > 0 ? (
            images.map((img, i) => (
              <div
                key={img.url}
                ref={(el) => {
                  imageRefs.current[i] = el;
                }}
                className="relative w-full overflow-hidden rounded-[28px] border-[3px] border-[#17150f] bg-white"
                style={{
                  aspectRatio:
                    img.width && img.height ? `${img.width} / ${img.height}` : "4 / 5",
                }}
              >
                <Image
                  src={img.url}
                  alt={img.altText ?? product.title}
                  fill
                  sizes="(min-width: 1024px) 45vw, 90vw"
                  className="object-contain"
                  priority={i === 0}
                />
              </div>
            ))
          ) : (
            <div className="flex aspect-4/5 w-full items-center justify-center rounded-[28px] border-[3px] border-[#17150f] bg-white text-[13px] font-semibold text-[#6f6a5f]">
              Immagine non disponibile
            </div>
          )}
        </div>
      </div>

      {/* Info prodotto */}
      <div className="lg:sticky lg:top-24">
        <h1 className="font-[family-name:var(--font-display)] text-[clamp(1.8rem,3.6vw,2.6rem)] font-extrabold leading-tight tracking-[-0.01em]">
          {product.title}
        </h1>

        <div className="mt-3 flex items-center gap-2.5">
          <span className="text-[22px] font-bold text-[#17150f]">
            {formatPrice(price.amount, price.currencyCode)}
          </span>
          {onSale && compareAt && (
            <span className="text-[16px] font-medium text-[#6f6a5f] line-through">
              {formatPrice(compareAt.amount, compareAt.currencyCode)}
            </span>
          )}
        </div>

        {/* Selettori opzioni (taglia, colore, ecc.) */}
        {product.options.map((opt, oi) => (
          <div key={opt.name} className="mt-6 flex items-end justify-between gap-4">
            <div>
              <span className="text-[13px] font-bold uppercase tracking-[0.06em] text-[#6f6a5f]">
                {opt.name}
              </span>
              <div className="mt-2 flex flex-wrap gap-2">
                {opt.values.map((value) => {
                  const active = selectedOptions[opt.name] === value;
                  return (
                    <button
                      key={value}
                      type="button"
                      onClick={() => selectOption(opt.name, value)}
                      className={`rounded-full border-2 px-4 py-2 text-[14px] font-bold transition-all duration-200 ${
                        active
                          ? "border-[#17150f] bg-[#17150f] text-[#ffd100]"
                          : "border-[#17150f] bg-white text-[#17150f] hover:bg-[#fff7dc]"
                      }`}
                    >
                      {value}
                    </button>
                  );
                })}
              </div>
            </div>

            {oi === 0 && (
              <div className="flex shrink-0 items-center gap-3 rounded-full border-2 border-[#17150f] bg-white px-2 py-1.5">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Diminuisci quantità"
                  className="grid h-8 w-8 place-items-center rounded-full hover:bg-[#ffd100]"
                >
                  <FiMinus size={14} aria-hidden />
                </button>
                <span className="min-w-[1.5rem] text-center text-[15px] font-bold">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Aumenta quantità"
                  className="grid h-8 w-8 place-items-center rounded-full hover:bg-[#ffd100]"
                >
                  <FiPlus size={14} aria-hidden />
                </button>
              </div>
            )}
          </div>
        ))}

        {/* Acquista ora + aggiungi al carrello: stessa larghezza, uno sotto l'altro */}
        <div className="mt-8 flex flex-col gap-3">
          <button
            type="button"
            onClick={handleBuyNow}
            disabled={!inStock || loading || buyingNow}
            className="flex w-full items-center justify-center gap-2 rounded-full border-2 border-[#17150f] bg-[#17150f] px-6 py-3.5 text-[15.5px] font-bold text-[#ffd100] shadow-[4px_4px_0_0_#17150f] transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-[#389EFF] hover:text-white hover:shadow-[6px_6px_0_0_#17150f] active:translate-y-0 active:shadow-[1px_1px_0_0_#17150f] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0 disabled:hover:bg-[#17150f] disabled:hover:text-[#ffd100] disabled:hover:shadow-[4px_4px_0_0_#17150f]"
          >
            <FiZap aria-hidden />
            {buyingNow ? "Reindirizzamento al checkout…" : inStock ? "Acquista ora" : "Esaurito"}
          </button>

          <button
            type="button"
            onClick={handleAdd}
            disabled={!inStock || loading}
            className="flex w-full items-center justify-center gap-2 rounded-full border-2 border-[#17150f] bg-[#ffd100] px-6 py-3.5 text-[15.5px] font-bold text-[#17150f] shadow-[4px_4px_0_0_#17150f] transition-all duration-200 ease-out hover:-translate-y-0.5 hover:shadow-[6px_6px_0_0_#17150f] active:translate-y-0 active:shadow-[1px_1px_0_0_#17150f] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0 disabled:hover:shadow-[4px_4px_0_0_#17150f]"
          >
            {justAdded ? (
              <>
                <FiCheck aria-hidden /> Aggiunto al carrello
              </>
            ) : (
              <>
                <FiShoppingBag aria-hidden />
                {inStock ? "Aggiungi al carrello" : "Esaurito"}
              </>
            )}
          </button>
        </div>

        {/* Dettagli in accordion: descrizione + info spedizioni/resi */}
        <Accordion
          items={[
            ...(product.descriptionHtml
              ? [
                  {
                    title: "Descrizione",
                    content: (
                      <div
                        dangerouslySetInnerHTML={{ __html: product.descriptionHtml }}
                      />
                    ),
                  },
                ]
              : []),
            {
              title: "Spedizioni e resi",
              content: (
                <p>
                  Spedizione gratuita da 49€, consegna in 2-4 giorni
                  lavorativi. Hai 30 giorni di tempo dalla consegna per un
                  reso o un cambio taglia — tutti i dettagli nella pagina{" "}
                  <a href="/resi-e-rimborsi" className="font-bold underline">
                    Resi e Rimborsi
                  </a>
                  .
                </p>
              ),
            },
          ]}
        />
      </div>
    </div>
  );
}
