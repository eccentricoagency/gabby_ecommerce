import { FiArrowRight } from "react-icons/fi";
import { getProducts, type ProductListItem } from "@/lib/shopify/storefront";
import HomeProductCard from "./HomeProductCard";
import ScrollMarquee from "./ScrollMarquee";
import { funnelDisplay, funnelSans } from "../fonts/fonts";

export default async function Showcase() {
  let products: ProductListItem[] = [];
  try {
    products = await getProducts(3);
  } catch {
    products = [];
  }

  if (products.length === 0) return null;

  return (
    <section
      className={`${funnelDisplay.variable} ${funnelSans.variable} bg-white font-[family-name:var(--font-sans)] text-[#17150f]`}
    >
      <div className="mx-auto max-w-[1680px] px-6 pt-20 sm:px-10 lg:px-12 lg:pt-24">
        <div className="mx-auto max-w-4xl text-center">
          <a
            href="/shop"
            className="group relative inline-flex items-center gap-2 rounded-full border-2 border-[#17150f] bg-[#ffd100] px-4 py-1.5 text-[13px] font-bold uppercase tracking-[0.08em] shadow-[3px_3px_0_0_#17150f] transition-all duration-200 ease-out hover:-translate-y-0.5 hover:-rotate-2 hover:shadow-[5px_5px_0_0_#17150f] active:translate-y-0 active:rotate-0 active:shadow-[1px_1px_0_0_#17150f]"
          >
            Vai allo shop
            <FiArrowRight
              size={14}
              aria-hidden
              className="transition-transform duration-200 group-hover:translate-x-1"
            />
          </a>
          <h2 className="mt-5 font-[family-name:var(--font-display)] text-[clamp(3.2rem,7.5vw,6rem)] font-extrabold leading-[0.95] tracking-[-0.02em]">
            Esplora la nuova collezione
          </h2>
          <p className="mt-4 text-[18.5px] text-[#4a463c]">
            Il mondo di Gabby, pronto da indossare.
          </p>
        </div>

        <div className="mx-auto mt-12 flex max-w-[1240px] snap-x snap-mandatory gap-5 overflow-x-auto pb-2 sm:gap-7 scrollbar-none [&::-webkit-scrollbar]:hidden lg:grid lg:grid-cols-3 lg:overflow-visible lg:pb-0 lg:snap-none">
          {products.map((product) => (
            <div
              key={product.id}
              className="w-[72%] shrink-0 snap-center lg:contents"
            >
              <HomeProductCard product={product} />
            </div>
          ))}
        </div>
      </div>

      <div className="mt-28 lg:mt-36">
        <ScrollMarquee text="Siete pronti gabbiani?" />
      </div>
    </section>
  );
}
