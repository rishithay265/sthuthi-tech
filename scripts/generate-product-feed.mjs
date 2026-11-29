// Writes dist/product-feed.csv from src/lib/products.ts (the catalog the pages,
// JSON-LD and Stripe checkout use), so ad-platform prices can't drift from the
// site. Served at https://sthuthi-tech.com/product-feed.csv.
//
// Columns match the feed format originally uploaded to the ad platform.

import { mkdir, writeFile } from "node:fs/promises"
import path from "node:path"
import { PRODUCTS, SITE_URL, fullDescription } from "../src/lib/products.ts"

const COLUMNS = [
  "item_id", "title", "description", "url", "brand", "seller_name", "image_url", "price", "availability",
  "target_countries", "store_country", "condition", "product_category", "seller_url", "seller_privacy_policy",
  "seller_tos", "is_eligible_search",
]

const cell = value => {
  const text = String(value)
  return /[",\n\r]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text
}

const rows = PRODUCTS.map(p => ({
  item_id: p.sku,
  title: p.title,
  description: fullDescription(p),
  url: `${SITE_URL}${p.path}`,
  brand: "Sthuthi Technologies",
  seller_name: "Sthuthi Technologies, LLC",
  image_url: p.image,
  price: `${(p.unitAmount / 100).toFixed(2)} USD`,
  availability: "in_stock",
  target_countries: "US",
  store_country: "US",
  condition: "new",
  product_category: "Business & Industrial > Training & Certification > AI Coding Tools",
  seller_url: SITE_URL,
  seller_privacy_policy: `${SITE_URL}/legal/privacy-policy`,
  seller_tos: `${SITE_URL}/legal/terms-of-service`,
  is_eligible_search: "true",
}))

const csv = [COLUMNS.join(","), ...rows.map(r => COLUMNS.map(c => cell(r[c])).join(","))].join("\n") + "\n"
const out = path.join(process.cwd(), "dist", "product-feed.csv")
await mkdir(path.dirname(out), { recursive: true })
await writeFile(out, csv)
console.log(`Wrote ${rows.length} products to dist/product-feed.csv`)
