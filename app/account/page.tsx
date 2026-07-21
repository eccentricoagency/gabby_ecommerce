// app/account/page.tsx
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { FiArrowRight, FiLogOut, FiShoppingBag } from "react-icons/fi";
import { customerQuery } from "@/lib/shopify/customer-account";
import { funnelDisplay, funnelSans } from "../fonts/fonts";

const CUSTOMER_QUERY = `
  query {
    customer {
      firstName
      lastName
      emailAddress { emailAddress }
      orders(first: 15, sortKey: PROCESSED_AT, reverse: true) {
        edges {
          node {
            id
            number
            processedAt
            financialStatus
            fulfillmentStatus
            totalPrice { amount currencyCode }
          }
        }
      }
    }
  }
`;

type Order = {
  id: string;
  number: number;
  processedAt: string;
  financialStatus: string;
  fulfillmentStatus: string;
  totalPrice: { amount: string; currencyCode: string };
};

type CustomerData = {
  customer: {
    firstName: string | null;
    lastName: string | null;
    emailAddress: { emailAddress: string } | null;
    orders: { edges: { node: Order }[] };
  } | null;
};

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

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("it-IT", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default async function AccountPage() {
  const token = (await cookies()).get("sh_access_token")?.value;
  if (!token) redirect("/login?error=login_required");

  let customer: CustomerData["customer"] = null;
  let loadError = false;

  try {
    const data = await customerQuery<CustomerData>(token, CUSTOMER_QUERY);
    customer = data.customer;
  } catch (err) {
    console.error(err);
    loadError = true;
  }

  if (!loadError && !customer) redirect("/login?error=login_required");

  const orders = customer?.orders.edges.map((e) => e.node) ?? [];
  const firstName = customer?.firstName?.trim();

  return (
    <main
      className={`${funnelDisplay.variable} ${funnelSans.variable} bg-white font-[family-name:var(--font-sans)] text-[#17150f]`}
    >
      <div className="mx-auto max-w-[1200px] px-6 sm:px-10 lg:px-12 py-10 lg:py-14">
        {/* Header account: sobrio, niente banner giallo */}
        <div className="flex flex-col gap-6 border-b-2 border-[#17150f]/10 pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="inline-block rounded-full border-2 border-[#17150f] bg-[#fff7dc] px-3.5 py-1 text-[12px] font-bold uppercase tracking-[0.08em]">
              Il mio account
            </span>
            <h1 className="mt-4 font-[family-name:var(--font-display)] text-[clamp(1.8rem,3.4vw,2.6rem)] font-extrabold leading-[1.05] tracking-[-0.02em]">
              Ciao{firstName ? `, ${firstName}` : ""} 👋
            </h1>
            {customer?.emailAddress?.emailAddress && (
              <p className="mt-1.5 text-[14.5px] text-[#6f6a5f]">
                {customer.emailAddress.emailAddress}
              </p>
            )}
          </div>

          <div className="flex items-center gap-3">
            <a
              href="/shop"
              className="inline-flex items-center gap-2 rounded-full border-2 border-[#17150f] bg-[#389EFF] px-5 py-2.5 text-[14px] font-bold text-white shadow-[3px_3px_0_0_#17150f] transition-all duration-200 ease-out hover:-translate-y-0.5 hover:shadow-[5px_5px_0_0_#17150f] active:translate-y-0 active:shadow-[1px_1px_0_0_#17150f]"
            >
              <FiShoppingBag aria-hidden /> Vai allo shop
            </a>
            <a
              href="/auth/logout"
              className="inline-flex items-center gap-2 rounded-full border-2 border-[#17150f] bg-white px-5 py-2.5 text-[14px] font-bold transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#17150f] hover:text-[#ffd100]"
            >
              <FiLogOut aria-hidden /> Esci
            </a>
          </div>
        </div>

        {/* Ordini, subito in vista */}
        <div className="mt-10">
          <h2 className="font-[family-name:var(--font-display)] text-[20px] font-extrabold">
            I tuoi ordini
          </h2>

          <div className="mt-5">
            {loadError ? (
              <div className="rounded-[20px] border-2 border-[#17150f] bg-[#fff7dc] p-10 text-center">
                <p className="text-[15px] text-[#4a463c]">
                  Non riusciamo a caricare i tuoi ordini in questo momento.
                  Riprova tra poco.
                </p>
              </div>
            ) : orders.length === 0 ? (
              <div className="rounded-[20px] border-2 border-dashed border-[#17150f]/25 bg-[#fafaf7] p-10 text-center">
                <p className="text-[15px] text-[#4a463c]">
                  Non hai ancora ordini. Quando farai il tuo primo acquisto lo
                  vedrai qui.
                </p>
                <a
                  href="/shop"
                  className="mt-5 inline-flex items-center gap-2 rounded-full border-2 border-[#17150f] bg-[#ffd100] px-6 py-3 text-[14.5px] font-bold text-[#17150f] shadow-[3px_3px_0_0_#17150f] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[5px_5px_0_0_#17150f]"
                >
                  Scopri il catalogo <FiArrowRight aria-hidden />
                </a>
              </div>
            ) : (
              <div className="overflow-hidden rounded-[20px] border-2 border-[#17150f]">
                {orders.map((o, i) => (
                  <div
                    key={o.id}
                    className={`flex flex-wrap items-center justify-between gap-3 px-6 py-4 ${
                      i % 2 === 0 ? "bg-white" : "bg-[#fafaf7]"
                    } ${i > 0 ? "border-t border-[#17150f]/10" : ""}`}
                  >
                    <div>
                      <div className="text-[15px] font-bold">
                        Ordine #{o.number}
                      </div>
                      <div className="text-[13px] text-[#6f6a5f]">
                        {formatDate(o.processedAt)}
                      </div>
                    </div>
                    <div className="text-[14.5px] font-bold">
                      {formatPrice(
                        o.totalPrice.amount,
                        o.totalPrice.currencyCode
                      )}
                    </div>
                    <span className="rounded-full bg-[#17150f] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.04em] text-white">
                      {o.fulfillmentStatus}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
