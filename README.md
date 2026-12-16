# M+Z East website

A Jekyll site for GitHub Pages with a Snipcart shopping cart. Colors: Yellowstone poster palette. Fonts: Oswald + Lato.

## 1. Set up Snipcart (once)

1. Create an account at snipcart.com.
2. In the dashboard, add your site's domain under **Account > Domains & URLs** (for example `m-and-z-east.github.io`). Snipcart checks prices by loading your product pages, so the domain must match `url:` in `_config.yml`.
3. Under **Account > API keys**, copy your **public** API key (use the TEST one first).
4. Paste it into `_config.yml`:
   ```yaml
   snipcart:
     api_key: "your-public-key-here"
   ```
5. In the Snipcart dashboard, connect **Stripe** (Store configuration > Payment gateway), and set up **shipping** and **taxes**.
6. Commit and push. Add an item to the cart on your live site and run a test checkout (Snipcart's test mode lets you do this without real charges).
7. When you're ready to sell, switch to the LIVE public key.

Until a real key is in `_config.yml`, the cart code is not loaded and "Add to cart" buttons do nothing.

## 2. Add or edit a product

Each product is one file in `_products/`. Copy an existing one, rename it (the file name becomes the web address and the product ID), and edit:

```yaml
---
title: "Cabin Tee"
category: clothing        # clothing, crafts or coasters
price: 24                  # or 24.50
image: /assets/img/products/cabin-tee.jpg
featured: true             # shows on the home page
summary: "Short description for the cart and search engines."
weight: 300                # grams (needed if you use calculated shipping)
options:                   # optional dropdown, e.g. sizes
  - S
  - M
  - L
details:                   # optional bullet list
  - 100% cotton
---
Longer description goes here, below the front matter. Plain text or Markdown.
```

- Put photos in `assets/img/products/` (square images, around 900x900, work best).
- To mark an item unavailable, add `sold_out: true`.
- Use `option_name: Scent` to rename the dropdown label (default is "Size").
- **Don't change a product's file name after customers have ordered it.** Snipcart uses it as the product ID.
- Each product should have a unique file name.
- The eight `Sample ...` products are placeholders. Delete them when your real ones are in.

## 3. Other things to edit

- Collections (names, blurbs): `_data/categories.yml`. To add a collection, add it there and copy `shop/clothing.md` to a new file with the new category.
- The home page is the About text plus a button to the shop: `index.html`. Contact: `contact.html`.
- Colors and fonts: the top of `assets/css/main.css`.
- Social links: uncomment the `social:` block in `_config.yml`.

## 4. Preview locally

```
bundle install
bundle exec jekyll serve
```
Then open http://localhost:4000. Install Ruby first if you don't have it.

## Before you open for business

- Add shipping, returns and privacy information. Stores usually need them, and Snipcart and Stripe expect them. Those pages are not included.
- Check which taxes you need to collect.
