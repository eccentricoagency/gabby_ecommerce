// app/auth/login/route.ts
import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import {
  discover,
  randomString,
  codeChallengeFromVerifier,
  CUSTOMER_AUTH,
} from "@/lib/shopify/customer-account";

export const runtime = "nodejs";

export async function GET() {
  const { authorization_endpoint } = await discover();

  // Parametri di sicurezza
  const state = randomString(32);
  const nonce = randomString(32);
  const codeVerifier = randomString(64);
  const codeChallenge = await codeChallengeFromVerifier(codeVerifier);

  // Costruiamo l'URL di autorizzazione
  const authUrl = new URL(authorization_endpoint);
  authUrl.searchParams.set("client_id", CUSTOMER_AUTH.CLIENT_ID);
  authUrl.searchParams.set("response_type", "code");
  authUrl.searchParams.set("redirect_uri", CUSTOMER_AUTH.REDIRECT_URI);
  // Scope: "customer-account-api:full" dà accesso completo ai dati cliente.
  // In alternativa scope granulari, es. "openid email customer_read_orders".
  authUrl.searchParams.set("scope", "openid email customer-account-api:full");
  authUrl.searchParams.set("state", state);
  authUrl.searchParams.set("nonce", nonce);
  authUrl.searchParams.set("code_challenge", codeChallenge);
  authUrl.searchParams.set("code_challenge_method", "S256");

  // Salviamo i valori transitori in cookie httpOnly (durata breve)
  const cookieStore = await cookies();
  const secure = process.env.NODE_ENV === "production";
  const opts = {
    httpOnly: true,
    secure,
    sameSite: "lax" as const,
    path: "/",
    maxAge: 600, // 10 minuti per completare il login
  };
  cookieStore.set("sh_state", state, opts);
  cookieStore.set("sh_nonce", nonce, opts);
  cookieStore.set("sh_verifier", codeVerifier, opts);

  return NextResponse.redirect(authUrl.toString());
}
