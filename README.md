# 💧 Montalvo's Pure Water — Website Redesign

### *A Complete Ground-Up Rebuild for a Family-Owned Water Business in the Antelope Valley*

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Glossary/HTML5)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![Vanilla JS](https://img.shields.io/badge/Vanilla%20JS-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![SEO Optimized](https://img.shields.io/badge/SEO-Optimized-34A853?style=for-the-badge&logo=google&logoColor=white)](https://developers.google.com/search/docs)
[![Performance](https://img.shields.io/badge/Code-47KB%20Total-00C853?style=for-the-badge)](https://web.dev/performance)
[![Responsive](https://img.shields.io/badge/Responsive-Mobile%20First-007EA7?style=for-the-badge)](https://en.wikipedia.org/wiki/Responsive_web_design)

**Montalvo's Pure Water** is a production website redesign for a real, family-owned water store operating two retail locations in Palmdale and Lancaster, California. The original site was a Webflow-generated export hosted on Google Cloud Storage — functional but bloated, visually dated, and lacking in SEO and performance. This project replaced the entire front end with a custom, hand-coded solution built from scratch using **zero frameworks and zero dependencies**.

> **📁 The `Version_Legacy/` folder** contains the original Webflow export for direct comparison.

---

## 🔄 Before vs. After — What Changed

| Aspect | Legacy (Webflow Export) | Current (Custom Build) |
|---|---|---|
| **Codebase Size** | ~580 KB (HTML + 3 CSS files + jQuery + Webflow runtime) | ~47 KB (1 HTML + 1 CSS + 1 JS) |
| **Dependencies** | jQuery 3.5.1, Webflow.js, normalize.css, Webflow CSS | Zero — pure vanilla HTML/CSS/JS |
| **CSS Strategy** | 3 separate stylesheets, auto-generated class soup | Single stylesheet with CSS custom properties design system |
| **Image Format** | Unoptimized JPGs (26 files, ~2.4 MB) | Optimized WebP (33 files, ~3.1 MB — more products, smaller per-image) |
| **Responsive Design** | Webflow breakpoints with inline styles | Mobile-first CSS media queries |
| **SEO** | Basic title and meta description | Full suite: Open Graph, Twitter Cards, JSON-LD structured data, canonical URL, sitemap, robots.txt |
| **Structured Data** | None | Dual `LocalBusiness` schema + `Organization` schema |
| **Product Display** | Static HTML grid, 17 products | Dynamic JS-rendered catalog with category filtering, 18 products |
| **Sections** | 5 content sections | 8 distinct sections including FAQ, testimonials, and pricing |
| **404 Page** | None visible | Custom branded 404 with glassmorphism and animated water drop |
| **Animations** | Webflow scroll triggers (JS-heavy) | Native CSS keyframes + lightweight Intersection Observer |

---

## 🎨 Design System & Visual Identity

The redesign establishes a cohesive visual language built on CSS custom properties:

*   **Color Palette:** Ocean-inspired blues (`#00a8e8` primary, `#007ea7` dark, `#003459` secondary) paired with a signature Montalvo's red (`#d93131`) accent — creating brand recognition while feeling clean and trustworthy.
*   **Typography:** **Outfit** — a modern geometric sans-serif from Google Fonts, used at weights 300–700 for both headlines and body copy, delivering a unified, premium feel.
*   **Glassmorphism:** Frosted-glass navbar with `backdrop-filter: blur()`, translucent FAQ accordion panels, and testimonial cards on a deep dark background.
*   **Micro-Interactions:** Scroll-triggered fade-in animations, hover transforms on product and location cards, floating stat counter with `@keyframes float`, and animated hamburger-to-X mobile menu transition.
*   **Gradient Accents:** A vivid `linear-gradient(#4facfe, #00f2fe)` applied as `background-clip: text` on hero and section headings for visual pop.

---

## ⚙️ Technical Architecture

### 1. Dynamic Product Catalog with Category Filtering
Products are defined as a centralized JS data array, rendered dynamically into the DOM, and filterable by category (`Water Essentials`, `Health & Beauty`, `Snacks & Drinks`, `Lifestyle & Gifts`). No page reload — just instant re-renders with scroll animations re-applied via `IntersectionObserver`.

```javascript
const products = [
    { name: "9.8 pH Alkaline Water", category: "water-gear", image: "images/alkaline-water.webp",
      desc: "Premium high-pH alkaline water for optimal hydration." },
    // ...18 total products across 4 categories
];

function renderProducts(filter = 'all') {
    productGrid.innerHTML = '';
    const filtered = filter === 'all'
        ? products
        : products.filter(p => p.category === filter);

    filtered.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-img"
                 loading="lazy" decoding="async">
            <div class="product-info">
                <h4>${product.name}</h4>
                <p>${product.desc}</p>
            </div>`;
        productGrid.appendChild(card);
        observer.observe(card); // Re-attach scroll animation
    });
}
```

### 2. Comprehensive SEO Implementation
The site implements production-grade SEO that the legacy Webflow version completely lacked:

*   **Dual JSON-LD `LocalBusiness` schemas** — one for each physical store location with geocoordinates, business hours, and contact info.
*   **`Organization` schema** linking Yelp profiles and brand identity.
*   **Open Graph & Twitter Card meta** with dedicated preview image (`preview.webp`).
*   **Canonical URL**, `robots.txt`, and `sitemap.xml` for crawler guidance.
*   **Semantic HTML5** — `<header>`, `<main>`, `<section>`, `<footer>`, `<address>`, `<details>` elements used appropriately.

### 3. Performance-First Image Pipeline
All product and storefront photography was re-exported as **WebP** with optimized compression, replacing the legacy JPGs. Hero image is preloaded via `<link rel="preload">`, and all below-fold images use `loading="lazy"` with `decoding="async"` for non-blocking rendering.

### 4. CSS Custom Properties Design System
A single `:root` declaration drives the entire visual system — colors, glass effects, shadows, and typography are all tokenized for consistency and maintainability:

```css
:root {
    --primary: #00a8e8;
    --primary-dark: #007ea7;
    --secondary: #003459;
    --accent: #00171f;
    --light: #dff0ff;
    --glass: rgba(255, 255, 255, 0.1);
    --glass-border: rgba(255, 255, 255, 0.2);
    --shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.15);
    --font-main: 'Outfit', sans-serif;
}
```

---

## 📂 Project Structure

```
MPWater/
├── index.html              # Single-page site — all sections
├── 404.html                # Branded error page with glassmorphism
├── style.css               # Complete design system (~17 KB)
├── main.js                 # Product engine, filters, scroll animations (~7 KB)
├── robots.txt              # Crawler directives
├── sitemap.xml             # Search engine sitemap
├── images/                 # 33 optimized WebP assets
│   ├── hero.webp           # Hero banner (preloaded)
│   ├── preview.webp        # OG/Twitter social preview card
│   ├── palmdale-store.webp # Storefront photography
│   ├── lancaster-store.webp
│   └── ...                 # Product photos, vending machines, etc.
└── Version_Legacy/         # ⚠️ Original Webflow export (for comparison)
    ├── index.html           # Webflow-generated markup
    ├── css/                 # 3 CSS files (normalize + webflow + custom)
    ├── js/                  # jQuery 3.5.1 + Webflow runtime
    └── images/              # Original JPG assets
```

---

## 🚀 Setup & Local Development

Zero dependencies — no `npm install`, no build step, no toolchain.

### Quick Start
1.  Clone this repository:
    ```bash
    git clone https://github.com/threadbearer/MPWater.git
    ```
2.  Serve locally with any static server:
    *   **VSCode:** Right-click `index.html` → **"Open with Live Server"**
    *   **Python:**
        ```bash
        python3 -m http.server 8000
        ```
3.  Open `http://localhost:8000` in your browser.

---

## 🛠️ Portfolio Context & Key Engineering Takeaways

*   **91% Code Reduction:** The custom build weighs **47 KB** of code compared to the legacy Webflow export's **580 KB** — eliminating jQuery, Webflow runtime, normalize.css, and auto-generated CSS class bloat while delivering significantly more functionality.
*   **Zero-Dependency Engineering:** Every interaction — mobile menu animation, product category filtering, scroll-triggered reveals — is implemented with native browser APIs. No jQuery, no framework overhead, no build pipeline.
*   **Production SEO from Scratch:** The legacy site had a title tag and a generic meta description. The rebuild implements the full spectrum: dual `LocalBusiness` JSON-LD, `Organization` schema, Open Graph, Twitter Cards, canonical URLs, sitemap, and robots.txt — resulting in measurably improved search visibility.
*   **Modern Image Pipeline:** Migrated from unoptimized JPGs to compressed WebPs with `loading="lazy"`, `decoding="async"`, and hero preloading — improving both LCP and CLS scores.
*   **Real Client, Real Business:** This is a production site for a real business serving the Antelope Valley since 2014, not a demo project. The design decisions reflect actual business needs: clear store locations, pricing transparency, 24/7 vending visibility, and a product catalog that the owners can expand by editing a simple JS array.
