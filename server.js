const express = require("express");
const axios   = require("axios");
const cheerio = require("cheerio");
const path    = require("path");

const app  = express();
const PORT = 3000;

// ─── Static files ─────────────────────────────────────────────────────────
app.use(express.static(path.join(__dirname)));

// ─── Cache ────────────────────────────────────────────────────────────────
let cache = null;
let cacheTime = 0;
const CACHE_TTL = 5 * 60 * 1000; // 5 minutes

// ─── Category map ─────────────────────────────────────────────────────────
const CATEGORY_MAP = {
  "אייפון":         "סמארטפון",
  "iphone":         "סמארטפון",
  "samsung":        "סמארטפון",
  "גלקסי":          "סמארטפון",
  "סמארטפון":       "סמארטפון",
  "סלולרי":         "סמארטפון",
  "מחשב נייד":      "מחשב נייד",
  "laptop":         "מחשב נייד",
  "macbook":        "מחשב נייד",
  "lenovo":         "מחשב נייד",
  "asus":           "מחשב נייד",
  "dell":           "מחשב נייד",
  "ipad":           "טאבלט",
  "טאבלט":          "טאבלט",
  "playstation":    "גיימינג",
  "nintendo":       "גיימינג",
  "quest":          "גיימינג",
  "קורקינט":        "קורקינט חשמלי",
  "scooter":        "קורקינט חשמלי",
  "כיסוי":          "אביזר",
  "מגן":            "אביזר",
  "זכוכית":         "אביזר",
  "אוזניות":        "אביזר",
  "שעון":           "שעון חכם",
};

function guessCategory(name) {
  const lower = name.toLowerCase();
  for (const [key, cat] of Object.entries(CATEGORY_MAP)) {
    if (lower.includes(key)) return cat;
  }
  return "אחר";
}

function guessBrand(name) {
  const lower = name.toLowerCase();
  if (lower.includes("apple") || lower.includes("iphone") || lower.includes("ipad") || lower.includes("macbook")) return "Apple";
  if (lower.includes("samsung") || lower.includes("גלקסי")) return "Samsung";
  if (lower.includes("xiaomi") || lower.includes("שיאומי")) return "Xiaomi";
  if (lower.includes("lenovo")) return "Lenovo";
  if (lower.includes("asus")) return "Asus";
  if (lower.includes("dell")) return "Dell";
  if (lower.includes("sony") || lower.includes("playstation")) return "Sony";
  if (lower.includes("nintendo")) return "Nintendo";
  if (lower.includes("meta") || lower.includes("quest")) return "Meta";
  return "MTMobile";
}

// ─── Scraper ───────────────────────────────────────────────────────────────
async function scrapeMTMobile() {
  const urls = [
    "https://mtmobile28.co.il/",
    "https://mtmobile28.co.il/product-category/smartphones/",
    "https://mtmobile28.co.il/product-category/laptops/",
    "https://mtmobile28.co.il/product-category/tablets/",
  ];

  const seen = new Set();
  const scraped = [];
  let idCounter = 1000;

  for (const url of urls) {
    try {
      const { data } = await axios.get(url, {
        timeout: 10000,
        headers: { "User-Agent": "Mozilla/5.0 (compatible; WeCom/1.0)" }
      });
      const $ = cheerio.load(data);

      $(".product-inner, .product, li.product").each((_, el) => {
        const $el = $(el);

        // Name
        const name = ($el.find(".product-title a, .woocommerce-loop-product__title, h2").first().text() || "").trim();
        if (!name || seen.has(name)) return;

        // Price — grab the first number that looks like a price
        const priceRaw = $el.find(".product-price, .price, .woocommerce-Price-amount").first().text();
        const priceMatch = priceRaw.replace(/,/g, "").match(/[\d]+(?:\.\d+)?/);
        const price = priceMatch ? Math.round(parseFloat(priceMatch[0])) : null;
        if (!price || price < 10) return;

        // Old price (strikethrough)
        const oldRaw = $el.find(".product-price del, .price del, del .woocommerce-Price-amount").first().text();
        const oldMatch = oldRaw.replace(/,/g, "").match(/[\d]+(?:\.\d+)?/);
        const oldPrice = oldMatch ? Math.round(parseFloat(oldMatch[0])) : null;

        // Image
        const img = $el.find("img").first().attr("src") ||
                    $el.find("img").first().attr("data-src") || null;

        // Stock
        const stockText = $el.find(".stock-status, .stock").text().toLowerCase();
        const inStock = !stockText.includes("אזל") && !stockText.includes("out of stock");

        // Link
        const link = $el.find("a").first().attr("href") || null;

        seen.add(name);
        scraped.push({
          id: idCounter++,
          source: "mtmobile",
          name,
          price,
          oldPrice: oldPrice && oldPrice > price ? oldPrice : null,
          img: img || null,
          category: guessCategory(name),
          brand: guessBrand(name),
          shortDesc: name,
          fullDesc: name,
          inStock,
          link,
          connectivity: [],
          specs: { "מחיר": `₪${price.toLocaleString()}`, "מקור": "MTMobile" },
          rating: 4.5,
          reviews: 0,
          badge: oldPrice ? "sale" : null,
        });
      });
    } catch (err) {
      console.warn(`[scraper] Failed to fetch ${url}: ${err.message}`);
    }
  }

  return scraped;
}

// ─── API: GET /api/sync ────────────────────────────────────────────────────
app.get("/api/sync", async (req, res) => {
  const now = Date.now();

  if (cache && (now - cacheTime) < CACHE_TTL) {
    console.log("[sync] Returning cached data");
    return res.json({ ok: true, products: cache, cached: true, count: cache.length });
  }

  console.log("[sync] Scraping MTMobile…");
  try {
    const scraped = await scrapeMTMobile();
    cache = scraped;
    cacheTime = now;
    console.log(`[sync] Got ${scraped.length} products from MTMobile`);
    res.json({ ok: true, products: scraped, cached: false, count: scraped.length });
  } catch (err) {
    console.error("[sync] Error:", err.message);
    res.status(500).json({ ok: false, error: err.message, products: [] });
  }
});

// ─── API: GET /api/status ──────────────────────────────────────────────────
app.get("/api/status", (req, res) => {
  res.json({
    ok: true,
    cached: !!cache,
    count: cache ? cache.length : 0,
    cacheAge: cache ? Math.round((Date.now() - cacheTime) / 1000) + "s" : null,
    nextRefresh: cache ? Math.max(0, Math.round((CACHE_TTL - (Date.now() - cacheTime)) / 1000)) + "s" : "on next /api/sync call"
  });
});

// ─── Start ─────────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n  WeCom server running at http://localhost:${PORT}`);
  console.log(`  Production URL: https://onlineshop.wecom.co.il`);
  console.log(`  Sync endpoint: http://localhost:${PORT}/api/sync`);
  console.log(`  Status:        http://localhost:${PORT}/api/status\n`);
});
