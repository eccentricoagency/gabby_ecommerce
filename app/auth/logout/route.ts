// app/auth/logout/route.ts
import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { discover, CUSTOMER_AUTH } from "@/lib/shopify/customer-account";

export const runtime = "nodejs";

export async function GET() {
  const cookieStore = await cookies();
  const idToken = cookieStore.get("sh_id_token")?.value;

  const { end_session_endpoint } = await discover();

  // Cancella la sessione locale
  const clear = ["sh_access_token", "sh_refresh_token", "sh_id_token"];

  // Se disponibile, chiudiamo anche la sessione lato Shopify (single logout)
  if (end_session_endpoint && idToken) {
    const logoutUrl = new URL(end_session_endpoint);
    logoutUrl.searchParams.set("id_token_hint", idToken);
    logoutUrl.searchParams.set(
      "post_logout_redirect_uri",
      `${CUSTOMER_AUTH.APP_ORIGIN}/`
    );
    const res = NextResponse.redirect(logoutUrl.toString());
    clear.forEach((c) => res.cookies.delete(c));
    return res;
  }

  const res = NextResponse.redirect(`${CUSTOMER_AUTH.APP_ORIGIN}/`);
  clear.forEach((c) => res.cookies.delete(c));
  return res;
}

// ---------------------------------------------------------------------------
// ESEMPIO d'uso — in un Server Component (es. app/account/page.tsx):
//
//   import { cookies } from "next/headers";
//   import { customerQuery } from "@/lib/shopify/customer-account";
//
//   const CUSTOMER_QUERY = `
//     query {
//       customer {
//         firstName
//         lastName
//         emailAddress { emailAddress }
//         orders(first: 10) {
//           edges { node { id number processedAt } }
//         }
//       }
//     }
//   `;
//
//   export default async function AccountPage() {
//     const token = (await cookies()).get("sh_access_token")?.value;
//     if (!token) redirect("/login");
//     const data = await customerQuery(token, CUSTOMER_QUERY);
//     // ... render dati cliente
//   }
// ---------------------------------------------------------------------------
