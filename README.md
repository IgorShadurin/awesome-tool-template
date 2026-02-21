# Awesome Tool Template App

A fast, conversion-focused **website template for any web tool**.

This repository is built to help you launch a polished landing presence for your product quickly.  
It is written for teams that need a clean multi-language site with strong content structure, SEO-ready pages, and a reliable start for future growth.

Use this as a starter for:
- SaaS tools and AI utilities
- Productivity dashboards
- Creator, marketing, and growth platforms
- Any web application that needs a modern launch page with support for multiple audiences

## What this template includes

This template app provides a complete set of implemented website building blocks:

- Structured landing sections for features, pricing-style messaging, social proof, and calls-to-action
- **Built-in i18n support** with language-aware routes and locale switching
- Optimized metadata and route-level SEO defaults for search visibility
- Alternate language links and canonical URL handling for multilingual SEO
- Sitemap generation and page discoverability setup
- Contact and notification flow for lead capture
- Privacy and terms pages included in the starter structure
- Locale-aware routing for better user experience across regions
- Responsive page layout and reusable sections for easy content expansion
- Easy brand/logo and icon integration in the standard web app surface

## Why use this template

This is a practical starting point if you need:

- A ready landing experience for a new web tool
- Better search visibility from day one
- Multi-language support without rebuilding the full site architecture
- A flexible structure that can grow from static launch content to dynamic product pages

## Run it locally

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

By default, the app runs at `http://localhost:3000`.

## Production run

```bash
# Create a production build
npm run build

# Start production server
npm start
```

## Generate OG/Social Image (Codex)

When you need the OG image in repo as `public/templateapp-og-image.png`, capture it as a square viewport:

```text
1) Open app at http://localhost:3001
2) Set viewport to 1200x1200
3) Take screenshot and save as `public/templateapp-og-image.png`
```

Codex/MCP instructions:

```js
// Open the page in MCP Chrome
await mcp__chrome-devtools__new_page({ url: "http://localhost:3001" });

// Force square viewport
await mcp__chrome-devtools__resize_page({ width: 1200, height: 1200 });

// Capture and save the final image
await mcp__chrome-devtools__take_screenshot({
  filePath: "public/templateapp-og-image.png",
});

// Close the page
await mcp__chrome-devtools__close_page({ pageId: 2 }); // use the active page id shown in your browser session
```

Optional local verification (terminal):

```bash
sips -g pixelWidth -g pixelHeight public/templateapp-og-image.png
```

Keep only this file for the template hero/social image and do not keep an additional non-square variant.

## Environment setup

- Copy the example environment file:

```bash
cp .env.example .env.local
```

- Fill the required values before running local or production builds.

## Quick customization

- Replace brand names and core copy in the content sections to match your product.
- Add new languages in the template’s locale data and connect translated copy.
- Add additional route pages and section blocks as your product expands.
