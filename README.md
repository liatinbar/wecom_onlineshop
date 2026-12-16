# wecom online shop: early prototype

**The first working prototype of an online shop for wecom, an Israeli mobile operator, selling phones, laptops, tablets and accessories.** It is a Hebrew, right-to-left store with a product catalog, filters, product pages and a cart.

Designed and built by **Liat Inbar Reis**.

<img src="docs/screenshot.jpg" width="720" alt="The shop's home page with the product grid and filters">

> **This is an early version.** The design of the shop in the [wecom online demo](https://liatinbar.github.io/wecom-demo/shop/) is based on this prototype, and that demo replaces it. See the [case study](https://liatinbar.github.io/portfolio/work/wecom.html) for the full project.

> The design of the [live wecom shop](https://shop.we-com.co.il/) builds on this prototype. This repository isn't connected to the live shop, and its prices, stock and reviews are sample data.

## What works

- **Catalog:** 20 products with filters for price, category, brand, screen size and storage, plus search and sorting
- **Product page:** an image gallery, specifications, connectivity and related products
- **Cart:** add and remove items and change quantities, saved in the browser
- **Responsive:** desktop, tablet and mobile layouts, with a separate hero image for each

## How it's built

Plain HTML, CSS and JavaScript, with a small Express server.

| File | Role |
|---|---|
| `index.html`, `app.js` | The store page: catalog, filters, search and sorting |
| `product.html`, `product.js` | The product page |
| `cart.html`, `cart.js` | The cart |
| `products.js` | Sample product data |
| `style.css` | All styles (RTL) |
| `server.js` | Serves the site. It also includes an experimental `/api/sync` endpoint that read product prices from a supplier's website. |
| `imgs/` | Product and hero images |

## Run it locally

```bash
npm install
npm start
```

Then open http://localhost:3000.

The pages also open from any static server. Without `server.js`, the store shows the sample catalog only.
