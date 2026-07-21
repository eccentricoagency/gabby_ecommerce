// app/shop/[handle]/page.tsx
import { notFound } from "next/navigation";
import { FiArrowLeft } from "react-icons/fi";
import { getProductByHandle } from "@/lib/shopify/storefront";
import ProductDetailView from "../../components/ProductDetailView";
import RelatedProducts from "../../components/RelatedProducts";
import { funnelDisplay, funnelSans } from "../../fonts/fonts";

export default async function ProductPage({
  params,
}: {
  params: Promise<{ handle: string }>;
}) {
  const { handle } = await params;

  let product;
  try {
    product = await getProductByHandle(handle);
  } catch (err) {
    console.error(err);
    product = null;
  }

  if (!product) notFound();

  return (
    <main
      className={`${funnelDisplay.variable} ${funnelSans.variable} bg-white font-[family-name:var(--font-sans)] text-[#17150f]`}
    >
      <div className="mx-auto max-w-[1200px] px-6 sm:px-10 lg:px-12 py-10 lg:py-14">
        <a
          href="/shop"
          className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#6f6a5f] hover:text-[#17150f] hover:underline"
        >
          <FiArrowLeft aria-hidden /> Torna allo shop
        </a>

        <div className="mt-6">
          <ProductDetailView product={product} />
        </div>

        <RelatedProducts excludeId={product.id} />
      </div>
    </main>
  );
}
