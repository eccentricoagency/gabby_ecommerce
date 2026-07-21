import { getProducts, type ProductListItem } from "@/lib/shopify/storefront";
import HomeProductCard from "./HomeProductCard";

export default async function RelatedProducts({
  excludeId,
}: {
  excludeId: string;
}) {
  let products: ProductListItem[] = [];
  try {
    products = (await getProducts(8)).filter((p) => p.id !== excludeId).slice(0, 3);
  } catch {
    products = [];
  }

  if (products.length === 0) return null;

  return (
    <div className="mt-20 border-t-2 border-dashed border-[#17150f]/15 pt-14 lg:mt-28 lg:pt-16">
      <h2 className="font-[family-name:var(--font-display)] text-[clamp(1.8rem,3.6vw,2.6rem)] font-extrabold leading-tight tracking-[-0.01em]">
        Potrebbe interessarti anche
      </h2>

      <div className="mt-8 grid grid-cols-2 gap-5 sm:gap-6 lg:grid-cols-3">
        {products.map((product) => (
          <HomeProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
