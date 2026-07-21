// app/auth/callback/route.ts
import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { exchangeCodeForTokens, CUSTOMER_AUTH } from "@/lib/shopify/customer-account";

export const runtime = "nodejs";

export async function GET(req: NextRequest) {
  const url = new URL(req.url);
  const code = url.searchParams.get("code");
  const returnedState = url.searchParams.get("state");

  const cookieStore = await cookies();
  const savedState = cookieStore.get("sh_state")?.value;
  const verifier = cookieStore.get("sh_verifier")?.value;

  // Verifica anti-CSRF: lo state tornato deve combaciare con quello salvato
  if (!code || !returnedState || !savedState || returnedState !== savedState || !verifier) {
    return NextResponse.redirect(`${CUSTOMER_AUTH.APP_ORIGIN}/login?error=invalid_state`);
  }

  let tokens;
  try {
    tokens = await exchangeCodeForTokens(code, verifier);
  } catch (err) {
    console.error(err);
    return NextResponse.redirect(`${CUSTOMER_AUTH.APP_ORIGIN}/login?error=token_exchange`);
  }

  const res = NextResponse.redirect(`${CUSTOMER_AUTH.APP_ORIGIN}/account`);
  const secure = process.env.NODE_ENV === "production";

  // NOTA: i cookie hanno un limite di ~4KB. Per iniziare va bene salvare i token
  // in cookie httpOnly. In produzione valuta di cifrarli (es. iron-session/jose)
  // o di usare un session store lato server / DB, specie per il refresh token.
  res.cookies.set("sh_access_token", tokens.access_token, {
    httpOnly: true,
    secure,
    sameSite: "lax",
    path: "/",
    maxAge: tokens.expires_in ?? 3600, // access token: ~1 ora
  });

  if (tokens.refresh_token) {
    res.cookies.set("sh_refresh_token", tokens.refresh_token, {
      httpOnly: true,
      secure,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 30, // refresh token: 30 giorni
    });
  }

  if (tokens.id_token) {
    // Serve per il logout (id_token_hint). Se non ti serve, puoi ometterlo.
    res.cookies.set("sh_id_token", tokens.id_token, {
      httpOnly: true,
      secure,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 30,
    });
  }

  // Puliamo i cookie transitori
  res.cookies.delete("sh_state");
  res.cookies.delete("sh_nonce");
  res.cookies.delete("sh_verifier");

  return res;
}
