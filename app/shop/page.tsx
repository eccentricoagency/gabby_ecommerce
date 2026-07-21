// app/shop/page.tsx
import { FiRefreshCw, FiShield, FiTruck } from "react-icons/fi";
import { getProducts, type ProductListItem } from "@/lib/shopify/storefront";
import HomeProductCard from "../components/HomeProductCard";
// Carosello hero temporaneamente disattivato su richiesta — per
// riattivarlo, reintroduci <ShopHeroCarousel products={products} /> al
// posto della sezione statica qui sotto.
// import ShopHeroCarousel from "../components/ShopHeroCarousel";
import { funnelDisplay, funnelSans } from "../fonts/fonts";

const TRUST_BADGES = [
  {
    icon: FiTruck,
    label: "Spedizione gratis da 49€",
  },
  {
    icon: FiRefreshCw,
    label: "Reso gratuito in 30 giorni",
  },
  {
    icon: FiShield,
    label: "Pagamenti sicuri",
  },
];

export default async function ShopPage() {
  let products: ProductListItem[] = [];
  let loadError = false;

  try {
    products = await getProducts();
  } catch (err) {
    console.error(err);
    loadError = true;
  }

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
        <div className="mx-auto max-w-[1680px] px-6 pt-8 pb-16 text-center sm:px-10 lg:px-12 lg:pt-10 lg:pb-20">
          <h1 className="mx-auto max-w-4xl font-[family-name:var(--font-display)] text-[clamp(3.2rem,7vw,5.6rem)] font-extrabold leading-[0.96] tracking-[-0.02em]">
            Tutto il merch di Gabby16Bit
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-[17px] text-[#3a3626] sm:text-[18.5px]">
            Vestiti come la crew: felpe, t-shirt e cappelli pensati per chi
            vive Gabby16Bit ogni giorno. Nuovo drop ogni mese.
          </p>

          <div className="mx-auto mt-8 flex max-w-2xl flex-wrap items-center justify-center gap-3">
            {TRUST_BADGES.map(({ icon: Icon, label }) => (
              <span
                key={label}
                className="inline-flex items-center gap-2 rounded-full border-2 border-[#17150f] bg-[#fff7dc] px-4 py-2 text-[13.5px] font-bold text-[#17150f]"
              >
                <Icon size={15} aria-hidden />
                {label}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Prodotti, mappati in diretta da Shopify */}
      <div className="mx-auto max-w-[1680px] px-6 pt-4 pb-24 sm:px-10 lg:px-12 lg:pt-6 lg:pb-32">
        {loadError ? (
          <div className="rounded-[24px] border-2 border-[#17150f] bg-[#fff7dc] p-10 text-center">
            <p className="text-[16px] font-medium text-[#4a463c]">
              Non riusciamo a caricare i prodotti in questo momento. Riprova
              tra poco.
            </p>
          </div>
        ) : products.length === 0 ? (
          <div className="rounded-[24px] border-2 border-[#17150f] bg-[#fff7dc] p-10 text-center">
            <p className="text-[16px] font-medium text-[#4a463c]">
              Il catalogo è in arrivo: torna presto per il primo drop.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-5 sm:gap-6 lg:grid-cols-4">
            {products.map((product) => (
              <HomeProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
