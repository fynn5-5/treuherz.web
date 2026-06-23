export interface ShopifyProduct {
  id: string
  handle: string
  title: string
  description: string
  descriptionHtml: string
  tags: string[]
  priceRange: {
    minVariantPrice: { amount: string; currencyCode: string }
    maxVariantPrice: { amount: string; currencyCode: string }
  }
  compareAtPriceRange?: {
    minVariantPrice: { amount: string; currencyCode: string }
  }
  images: { url: string; altText: string | null; width: number; height: number }[]
  variants: ShopifyVariant[]
  featuredImage: { url: string; altText: string | null } | null
}

export interface ShopifyVariant {
  id: string
  title: string
  availableForSale: boolean
  price: { amount: string; currencyCode: string }
  compareAtPrice?: { amount: string; currencyCode: string } | null
  selectedOptions: { name: string; value: string }[]
}

const SHOPIFY_DOMAIN = process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN
const SHOPIFY_TOKEN = process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN

async function shopifyFetch<T>(query: string, variables?: Record<string, unknown>): Promise<T> {
  if (!SHOPIFY_DOMAIN || !SHOPIFY_TOKEN) {
    throw new Error("Shopify env vars not set — using mock data")
  }

  const res = await fetch(`https://${SHOPIFY_DOMAIN}/api/2024-01/graphql.json`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Shopify-Storefront-Access-Token": SHOPIFY_TOKEN,
    },
    body: JSON.stringify({ query, variables }),
  })

  const json = await res.json()
  if (json.errors) throw new Error(json.errors[0].message)
  return json.data
}

export async function getProducts(): Promise<ShopifyProduct[]> {
  if (!SHOPIFY_DOMAIN || !SHOPIFY_TOKEN) {
    const { mockProducts } = await import("@/data/products")
    return mockProducts
  }

  const data = await shopifyFetch<{
    products: { edges: { node: ShopifyProduct }[] }
  }>(`{
    products(first: 20) {
      edges {
        node {
          id handle title description descriptionHtml tags
          priceRange { minVariantPrice { amount currencyCode } maxVariantPrice { amount currencyCode } }
          compareAtPriceRange { minVariantPrice { amount currencyCode } }
          images(first: 5) { edges { node { url altText width height } } }
          variants(first: 10) {
            edges {
              node {
                id title availableForSale
                price { amount currencyCode }
                compareAtPrice { amount currencyCode }
                selectedOptions { name value }
              }
            }
          }
          featuredImage { url altText }
        }
      }
    }
  }`)

  return data.products.edges.map((e) => e.node)
}

export async function getProductByHandle(handle: string): Promise<ShopifyProduct | null> {
  if (!SHOPIFY_DOMAIN || !SHOPIFY_TOKEN) {
    const { mockProducts } = await import("@/data/products")
    return mockProducts.find((p) => p.handle === handle) ?? null
  }

  const data = await shopifyFetch<{ productByHandle: ShopifyProduct | null }>(
    `query GetProduct($handle: String!) {
      productByHandle(handle: $handle) {
        id handle title description descriptionHtml tags
        priceRange { minVariantPrice { amount currencyCode } maxVariantPrice { amount currencyCode } }
        compareAtPriceRange { minVariantPrice { amount currencyCode } }
        images(first: 8) { edges { node { url altText width height } } }
        variants(first: 20) {
          edges {
            node {
              id title availableForSale
              price { amount currencyCode }
              compareAtPrice { amount currencyCode }
              selectedOptions { name value }
            }
          }
        }
        featuredImage { url altText }
      }
    }`,
    { handle }
  )

  return data.productByHandle
}

export function formatPrice(amount: string | number): string {
  const num = typeof amount === "string" ? parseFloat(amount) : amount
  return num.toFixed(2).replace(".", ",") + " €"
}
