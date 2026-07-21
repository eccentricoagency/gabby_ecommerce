// app/api/cart/route.ts
//
// Espone il carrello Shopify (Storefront Cart API) al client. Il carrello
// vero e proprio vive lato Shopify: qui teniamo solo l'id in un cookie
// httpOnly e facciamo da ponte verso lib/shopify/storefront.ts, così il
// token Storefront non finisce mai nel bundle del browser.

import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import {
  addCartLine,
  createCart,
  getCart,
  removeCartLine,
  updateCartLine,
} from "@/lib/shopify/storefront";

export const runtime = "nodejs";

const CART_COOKIE = "cart_id";
const COOKIE_OPTS = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
  path: "/",
  maxAge: 60 * 60 * 24 * 30, // 30 giorni, come la durata tipica di un cart Shopify
};

export async function GET() {
  const cookieStore = await cookies();
  const cartId = cookieStore.get(CART_COOKIE)?.value;

  if (!cartId) {
    return NextResponse.json({ cart: null });
  }

  try {
    const cart = await getCart(cartId);
    return NextResponse.json({ cart });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ cart: null });
  }
}

export async function POST(req: NextRequest) {
  const { merchandiseId, quantity } = await req.json();
  if (!merchandiseId) {
    return NextResponse.json({ error: "merchandiseId mancante" }, { status: 400 });
  }

  const cookieStore = await cookies();
  let cartId = cookieStore.get(CART_COOKIE)?.value;

  try {
    if (!cartId) {
      const newCart = await createCart();
      cartId = newCart.id;
    }

    const cart = await addCartLine(cartId, merchandiseId, quantity ?? 1);
    const res = NextResponse.json({ cart });
    res.cookies.set(CART_COOKIE, cartId, COOKIE_OPTS);
    return res;
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: "Impossibile aggiungere il prodotto al carrello" },
      { status: 500 }
    );
  }
}

export async function PATCH(req: NextRequest) {
  const { lineId, quantity } = await req.json();
  const cookieStore = await cookies();
  const cartId = cookieStore.get(CART_COOKIE)?.value;

  if (!cartId || !lineId || typeof quantity !== "number") {
    return NextResponse.json({ error: "Parametri mancanti" }, { status: 400 });
  }

  try {
    const cart = await updateCartLine(cartId, lineId, quantity);
    return NextResponse.json({ cart });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: "Impossibile aggiornare il carrello" },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  const { lineId } = await req.json();
  const cookieStore = await cookies();
  const cartId = cookieStore.get(CART_COOKIE)?.value;

  if (!cartId || !lineId) {
    return NextResponse.json({ error: "Parametri mancanti" }, { status: 400 });
  }

  try {
    const cart = await removeCartLine(cartId, lineId);
    return NextResponse.json({ cart });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: "Impossibile rimuovere il prodotto" },
      { status: 500 }
    );
  }
}
