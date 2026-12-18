# GreenSprout — Plant Nursery & Gardening Shop

A complete, realistic, static plant-nursery store (site #65 in the
professional-websites series). Original fictional brand, USD pricing,
botanical deep-green / cream / terracotta design with serif display
headings, arched image cards, leaf motifs and a dark/light theme toggle.
Fully phone-responsive.

## Pages
- `index.html` — hero, category tiles, personalised picks for signed-in
  growers (by home light and experience), bestsellers, Sprout Club and
  workshop/clinic promos, reviews, newsletter with validation.
- `shop.html` — 32 products across 7 categories (Indoor Plants,
  Succulents & Cacti, Outdoor & Garden, Herbs & Edibles, Pots &
  Planters, Soil & Care, Tools & Kits) with search, category / light /
  difficulty / pet-safe / price / on-sale filters, sorting, wishlist
  hearts, compare up to 3, quick add-to-cart.
- `product.html?id=` — gallery with thumbnails, pot-size and planter
  colour variants with live price changes, quantity, full care profile
  (light, water, humidity, temperature), pet-safety flag, delivery
  estimate, grower reviews, related products.
- `finder.html` — Plant Finder quiz: five questions (light, watering
  habits, experience, pets, dream plant) scoring the whole catalog,
  top six matches with match percentages.
- `care.html` — six care guides (modal reader), an interactive
  watering-schedule generator (plant type / light / season / pot size,
  saveable to the dashboard) and a light checker with plant picks.
- `workshops.html` — six workshops and the plant clinic with generated
  session dates, time slots, seat counts, validated booking flow,
  booking references and cancellation.
- `subscriptions.html` — Sprout Club: three plans, frequency / light /
  experience / pet-safe setup, yearly price calculator, pause / skip /
  resume / cancel.
- `checkout.html` — cart review, promo codes (SPROUT10, GREEN15 over
  $75, FREESHIP), gift wrap + message, delivery date, full
  address/payment validation with card formatting and Luhn check,
  tax/shipping summary, order confirmation with order number and
  SproutPoints.
- `login.html` / `signup.html` / `forgot.html` — localStorage accounts;
  passwords stored only as a per-user salted hash, never plain text and
  never sent anywhere. Signup captures experience level and home light
  for recommendations. Forgot-password uses an on-page reset code.
- `dashboard.html` — profile and preferences, orders with reorder,
  my-plants journal (add plants, log watering/feeding), saved watering
  schedules, wishlist, subscriptions, workshop bookings, SproutPoints
  balance/tiers, saved addresses.
- `about.html`, `contact.html` (validated form, nursery details),
  `faq.html` (accordion).

## Systems
Cart drawer on every page; cart, wishlist, compare, subscriptions,
bookings, orders, account/session, journal, schedules, addresses,
points and theme all persist in localStorage (prefix `gs_`) and survive
reload. Toast notifications and inline form errors throughout. Every
link and button is functional.

## Images
36 real photographs from Pexels (free licence), downloaded into
`images/` and served locally — see `images/SOURCES.md`. Note: Pexels
search pages were Cloudflare-blocked during the build and Openverse was
rate-throttled, so photo IDs were fetched directly from the Pexels image
CDN and every image was visually verified before use.

## Run
Open `index.html` in a browser, or serve the folder with any static host
(GitHub Pages compatible: plain HTML/CSS/JS, no build step).
