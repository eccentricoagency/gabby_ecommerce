// lib/shopify/customer-account.ts
//
// Helper per la Shopify Customer Account API (OAuth 2.0 + PKCE).
// API version corrente: 2026-07.

const SHOP_DOMAIN = process.env.SHOPIFY_STORE_DOMAIN!; // es. your-store.myshopify.com (senza https://)
const CLIENT_ID = process.env.SHOPIFY_CUSTOMER_ACCOUNT_CLIENT_ID!;
const APP_ORIGIN = process.env.APP_ORIGIN!; // es. https://tuo-tunnel.ngrok.io (in dev NON usare localhost)
const REDIRECT_URI = `${APP_ORIGIN}/auth/callback`;
const API_VERSION = "2026-07";

export const CUSTOMER_AUTH = { CLIENT_ID, APP_ORIGIN, REDIRECT_URI };

// ---------------------------------------------------------------------------
// Discovery: scopriamo gli endpoint invece di hardcodarli (raccomandato da Shopify)
// ---------------------------------------------------------------------------
type OpenIdConfig = {
  authorization_endpoint: string;
  token_endpoint: string;
  end_session_endpoint?: string;
};

export async function discover(): Promise<OpenIdConfig> {
  const res = await fetch(
    `https://${SHOP_DOMAIN}/.well-known/openid-configuration`,
    { next: { revalidate: 3600 } } // questi endpoint cambiano raramente: cache 1h
  );
  if (!res.ok) throw new Error(`Discovery failed: ${res.status}`);
  return res.json();
}

async function graphqlEndpoint(): Promise<string> {
  try {
    const meta = await fetch(
      `https://${SHOP_DOMAIN}/.well-known/customer-account-api`,
      { next: { revalidate: 3600 } }
    ).then((r) => r.json());
    return meta.graphql_api ?? `https://${SHOP_DOMAIN}/customer/api/${API_VERSION}/graphql`;
  } catch {
    return `https://${SHOP_DOMAIN}/customer/api/${API_VERSION}/graphql`;
  }
}

// ---------------------------------------------------------------------------
// PKCE + helper crittografici (Web Crypto, runtime-agnostic)
// ---------------------------------------------------------------------------
function base64url(bytes: ArrayBuffer): string {
  const b = new Uint8Array(bytes);
  let str = "";
  for (let i = 0; i < b.length; i++) str += String.fromCharCode(b[i]);
  return btoa(str).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

export function randomString(length = 64): string {
  const arr = new Uint8Array(length);
  crypto.getRandomValues(arr);
  return base64url(arr.buffer).slice(0, length);
}

export async function codeChallengeFromVerifier(verifier: string): Promise<string> {
  const data = new TextEncoder().encode(verifier);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return base64url(digest);
}

// ---------------------------------------------------------------------------
// Token exchange e refresh
// ---------------------------------------------------------------------------
export type TokenSet = {
  access_token: string;
  expires_in: number;
  refresh_token?: string;
  id_token?: string;
  token_type: string;
  scope: string;
};

export async function exchangeCodeForTokens(
  code: string,
  codeVerifier: string
): Promise<TokenSet> {
  const { token_endpoint } = await discover();
  const body = new URLSearchParams({
    grant_type: "authorization_code",
    client_id: CLIENT_ID,
    redirect_uri: REDIRECT_URI,
    code,
    code_verifier: codeVerifier,
  });

  const res = await fetch(token_endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      // Per i client pubblici Shopify richiede l'header Origin, che deve
      // combaciare con una JavaScript origin registrata nelle impostazioni.
      Origin: APP_ORIGIN,
    },
    body,
  });

  if (!res.ok) {
    throw new Error(`Token exchange failed: ${res.status} ${await res.text()}`);
  }
  return res.json();
}

export async function refreshAccessToken(refreshToken: string): Promise<TokenSet> {
  const { token_endpoint } = await discover();
  const body = new URLSearchParams({
    grant_type: "refresh_token",
    client_id: CLIENT_ID,
    refresh_token: refreshToken,
  });

  const res = await fetch(token_endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded", Origin: APP_ORIGIN },
    body,
  });

  if (!res.ok) throw new Error(`Token refresh failed: ${res.status}`);
  return res.json();
}

// ---------------------------------------------------------------------------
// Query autenticata verso la Customer Account API
// ATTENZIONE: header Authorization SENZA prefisso "Bearer" (specificità di questa API).
// ---------------------------------------------------------------------------
export async function customerQuery<T = unknown>(
  accessToken: string,
  query: string,
  variables?: Record<string, unknown>
): Promise<T> {
  const endpoint = await graphqlEndpoint();
  const res = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: accessToken, // token grezzo, NO "Bearer "
    },
    body: JSON.stringify({ query, variables }),
  });

  const json = await res.json();
  if (json.errors) throw new Error(JSON.stringify(json.errors));
  return json.data as T;
}
