"use client";

import { useState } from "react";
import Image from "next/image";
import { FiCheck, FiShoppingBag } from "react-icons/fi";
import type { ProductListItem } from "@/lib/shopify/storefront";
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

export default function HomeProductCard({
  product,
}: {
  product: ProductListItem;
}) {
  const { addItem, loading } = useCart();
  const [justAdded, setJustAdded] = useState(false);

  const variant = product.variants.edges[0]?.node;
  const inStock = variant?.availableForSale ?? false;
  const price = product.priceRange.minVariantPrice;

  async function handleAdd(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    if (!variant || !inStock) return;
    await addItem(variant.id, 1);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1800);
  }

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-[22px] border-[3px] border-[#17150f] bg-white shadow-[5px_5px_0_0_#17150f] transition-transform hover:-translate-y-1">
      <a
        href={`/shop/${product.handle}`}
        aria-label={product.title}
        className="absolute inset-0 z-10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#389EFF] focus-visible:outline-offset-2"
      />

      <div className="relative aspect-square w-full overflow-hidden bg-white">
        {product.featuredImage && (
          <div className="absolute inset-5 sm:inset-6">
            <Image
              src={product.featuredImage.url}
              alt={product.featuredImage.altText ?? product.title}
              fill
              sizes="(min-width: 1024px) 38vw, (min-width: 640px) 45vw, 90vw"
              className="pointer-events-none object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </div>
        )}
      </div>

      <div className="relative flex flex-1 flex-col justify-between bg-[#17150f] p-5 sm:p-6">
        <h3 className="line-clamp-2 font-[family-name:var(--font-display)] text-[17px] font-extrabold leading-tight text-white sm:text-[19px]">
          {product.title}
        </h3>

        <div className="mt-3 flex items-center justify-between gap-2">
          <span className="text-[17px] font-bold text-[#ffd100]">
            {formatPrice(price.amount, price.currencyCode)}
          </span>

          <button
            type="button"
            onClick={handleAdd}
            disabled={!inStock || loading}
            className="relative z-20 inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border-2 border-[#ffd100] bg-[#ffd100] px-3.5 py-2.5 text-[12px] font-bold text-[#17150f] transition-all duration-200 ease-out hover:-translate-y-0.5 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {justAdded ? (
              <>
                <FiCheck aria-hidden /> Aggiunto
              </>
            ) : inStock ? (
              <>
                <FiShoppingBag aria-hidden /> Aggiungi al carrello
              </>
            ) : (
              <>Esaurito</>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
