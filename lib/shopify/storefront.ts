// lib/shopify/storefront.ts
//
// Helper per la Shopify Storefront API (carrello +, in futuro, prodotti).
// Serve un token pubblico "Storefront API access token":
// Shopify Admin -> Impostazioni -> App e canali di vendita -> Sviluppa app
// -> [la tua app] -> API Storefront -> genera/copia il token di accesso.
//
// Variabile d'ambiente richiesta (in aggiunta a quelle già presenti per il
// login cliente): SHOPIFY_STOREFRONT_API_TOKEN

const SHOP_DOMAIN = process.env.SHOPIFY_STORE_DOMAIN!;
const STOREFRONT_TOKEN = process.env.SHOPIFY_STOREFRONT_API_TOKEN!;
const API_VERSION = "2026-07";

const ENDPOINT = `https://${SHOP_DOMAIN}/api/${API_VERSION}/graphql.json`;

async function storefrontFetch<T = unknown>(
  query: string,
  variables?: Record<string, unknown>
): Promise<T> {
  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Shopify-Storefront-Access-Token": STOREFRONT_TOKEN,
    },
    body: JSON.stringify({ query, variables }),
    cache: "no-store",
  });

  const json = await res.json();
  if (json.errors) {
    throw new Error(JSON.stringify(json.errors));
  }
  return json.data as T;
}

// ---------------------------------------------------------------------------
// Tipi
// ---------------------------------------------------------------------------
export type Money = { amount: string; currencyCode: string };

export type CartLine = {
  id: string;
  quantity: number;
  cost: { totalAmount: Money };
  merchandise: {
    id: string;
    title: string;
    image: { url: string; altText: string | null } | null;
    product: { title: string; handle: string };
  };
};

export type Cart = {
  id: string;
  checkoutUrl: string;
  totalQuantity: number;
  cost: {
    subtotalAmount: Money;
    totalAmount: Money;
  };
  lines: { edges: { node: CartLine }[] };
};

const CART_FRAGMENT = `
  fragment CartFields on Cart {
    id
    checkoutUrl
    totalQuantity
    cost {
      subtotalAmount { amount currencyCode }
      totalAmount { amount currencyCode }
    }
    lines(first: 50) {
      edges {
        node {
          id
          quantity
          cost { totalAmount { amount currencyCode } }
          merchandise {
            ... on ProductVariant {
              id
              title
              image { url altText }
              product { title handle }
            }
          }
        }
      }
    }
  }
`;

// ---------------------------------------------------------------------------
// Carrello
// ---------------------------------------------------------------------------
export async function createCart(): Promise<Cart> {
  const query = `
    ${CART_FRAGMENT}
    mutation {
      cartCreate {
        cart { ...CartFields }
        userErrors { field message }
      }
    }
  `;
  const data = await storefrontFetch<{ cartCreate: { cart: Cart } }>(query);
  return data.cartCreate.cart;
}

export async function getCart(cartId: string): Promise<Cart | null> {
  const query = `
    ${CART_FRAGMENT}
    query($id: ID!) {
      cart(id: $id) { ...CartFields }
    }
  `;
  const data = await storefrontFetch<{ cart: Cart | null }>(query, {
    id: cartId,
  });
  return data.cart;
}

export async function addCartLine(
  cartId: string,
  merchandiseId: string,
  quantity = 1
): Promise<Cart> {
  const query = `
    ${CART_FRAGMENT}
    mutation($cartId: ID!, $lines: [CartLineInput!]!) {
      cartLinesAdd(cartId: $cartId, lines: $lines) {
        cart { ...CartFields }
        userErrors { field message }
      }
    }
  `;
  const data = await storefrontFetch<{ cartLinesAdd: { cart: Cart } }>(
    query,
    { cartId, lines: [{ merchandiseId, quantity }] }
  );
  return data.cartLinesAdd.cart;
}

export async function updateCartLine(
  cartId: string,
  lineId: string,
  quantity: number
): Promise<Cart> {
  const query = `
    ${CART_FRAGMENT}
    mutation($cartId: ID!, $lines: [CartLineUpdateInput!]!) {
      cartLinesUpdate(cartId: $cartId, lines: $lines) {
        cart { ...CartFields }
        userErrors { field message }
      }
    }
  `;
  const data = await storefrontFetch<{ cartLinesUpdate: { cart: Cart } }>(
    query,
    { cartId, lines: [{ id: lineId, quantity }] }
  );
  return data.cartLinesUpdate.cart;
}

export async function removeCartLine(
  cartId: string,
  lineId: string
): Promise<Cart> {
  const query = `
    ${CART_FRAGMENT}
    mutation($cartId: ID!, $lineIds: [ID!]!) {
      cartLinesRemove(cartId: $cartId, lineIds: $lineIds) {
        cart { ...CartFields }
        userErrors { field message }
      }
    }
  `;
  const data = await storefrontFetch<{ cartLinesRemove: { cart: Cart } }>(
    query,
    { cartId, lineIds: [lineId] }
  );
  return data.cartLinesRemove.cart;
}

// ---------------------------------------------------------------------------
// Prodotti
// ---------------------------------------------------------------------------
export type ProductListItem = {
  id: string;
  title: string;
  handle: string;
  featuredImage: { url: string; altText: string | null } | null;
  priceRange: { minVariantPrice: Money };
  compareAtPriceRange: { maxVariantPrice: Money };
  variants: {
    edges: { node: { id: string; availableForSale: boolean } }[];
  };
};

export async function getProducts(first = 24): Promise<ProductListItem[]> {
  const query = `
    query Products($first: Int!) {
      products(first: $first) {
        edges {
          node {
            id
            title
            handle
            featuredImage { url altText }
            priceRange {
              minVariantPrice { amount currencyCode }
            }
            compareAtPriceRange {
              maxVariantPrice { amount currencyCode }
            }
            variants(first: 1) {
              edges { node { id availableForSale } }
            }
          }
        }
      }
    }
  `;
  const data = await storefrontFetch<{
    products: { edges: { node: ProductListItem }[] };
  }>(query, { first });
  return data.products.edges.map((e) => e.node);
}

// ---------------------------------------------------------------------------
// Dettaglio prodotto
// ---------------------------------------------------------------------------
export type ProductVariantDetail = {
  id: string;
  title: string;
  availableForSale: boolean;
  price: Money;
  compareAtPrice: Money | null;
  selectedOptions: { name: string; value: string }[];
  image: { url: string; altText: string | null } | null;
};

export type ProductDetail = {
  id: string;
  title: string;
  handle: string;
  descriptionHtml: string;
  images: {
    edges: {
      node: { url: string; altText: string | null; width: number; height: number };
    }[];
  };
  priceRange: { minVariantPrice: Money };
  compareAtPriceRange: { maxVariantPrice: Money };
  options: { name: string; values: string[] }[];
  variants: { edges: { node: ProductVariantDetail }[] };
};

export async function getProductByHandle(
  handle: string
): Promise<ProductDetail | null> {
  const query = `
    query ProductByHandle($handle: String!) {
      product(handle: $handle) {
        id
        title
        handle
        descriptionHtml
        images(first: 10) {
          edges { node { url altText width height } }
        }
        priceRange {
          minVariantPrice { amount currencyCode }
        }
        compareAtPriceRange {
          maxVariantPrice { amount currencyCode }
        }
        options {
          name
          values
        }
        variants(first: 50) {
          edges {
            node {
              id
              title
              availableForSale
              price { amount currencyCode }
              compareAtPrice { amount currencyCode }
              selectedOptions { name value }
              image { url altText }
            }
          }
        }
      }
    }
  `;
  const data = await storefrontFetch<{ product: ProductDetail | null }>(
    query,
    { handle }
  );
  return data.product;
}
