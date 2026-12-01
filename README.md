# LuxeWood — Premium Furniture Website

A fully responsive, multi-page furniture e-commerce website built with pure HTML, CSS, and JavaScript. No frameworks, no dependencies — just clean, hand-written front-end code.

---

## Live Pages

| Page | File | Description |
|---|---|---|
| Home | `index.html` | Hero slider, categories, featured products, testimonials, newsletter |
| Shop | `shop.html` | Product listing with filters, sorting, grid/list view |
| Product Detail | `product-detail.html` | Gallery, options, reviews, related products |
| Checkout | `checkout.html` | Shipping form, 4 payment methods, order summary |
| Order Confirmation | `order-confirmation.html` | Success page with order details and next steps |
| About | `about.html` | Story, team, timeline, awards |
| Contact | `contact.html` | Contact form, FAQ accordion, showroom locator |

---

## Features

### Homepage
- Auto-advancing hero image slider (3 slides, 5s interval) with dot navigation and prev/next arrows
- Responsive hero — desktop shows wide landscape images, mobile switches to portrait images automatically
- Trust badges bar (Free Delivery, 5-Year Warranty, 30-Day Returns, Free Assembly)
- Category grid with hover overlays (Living Room, Bedroom, Dining, Office, Outdoor)
- Featured products section with tab filters (All / by category)
- Sale countdown timer (7-day auto countdown)
- New arrivals horizontal slider with arrow navigation
- Customer testimonials (3-column grid)
- Room inspiration gallery with hover effects
- Newsletter signup with success state
- Instagram feed grid
- Full footer with links, contact info, social icons, and payment icons

### Shop Page
- Filter sidebar: category, price range slider, material, finish color swatches, rating, availability
- Quick-filter tab buttons above the grid
- Sort by: Featured, Price Low–High, Price High–Low, Top Rated, Name A–Z
- Grid view / List view toggle
- Mobile filter toggle button
- Pagination controls
- Results count display

### Product Detail Page
- 4-image gallery with thumbnail switcher
- Finish color selector (4 colors with live label update)
- Size options with out-of-stock state
- Quantity input with +/− buttons
- Add to Cart, Buy Now, Wishlist buttons
- 4-tab section: Description, Specifications table, Reviews, Delivery & Returns
- Review summary with star rating bars
- Write-a-review form
- Related products grid

### Checkout Page
- 3-step layout: Contact Info → Shipping → Payment
- Delivery method toggle (Standard Free / Express Rs. 2,500) with live total update
- **4 payment methods:**
  - **Debit/Credit Card** — live card preview, auto Visa/Mastercard/Amex detection, number formatter, CVV
  - **JazzCash** — mobile number input, 3-step payment instructions
  - **EasyPaisa** — mobile number input, OTP flow instructions
  - **Cash on Delivery** — feature list, Rs. 50,000 limit notice
- Promo code field (`LUXE10` = 10% discount)
- Live order total calculation
- Full form validation with field-level error highlighting
- 2-second simulated payment processing animation
- Order saved to `localStorage`, cart cleared on success

### Order Confirmation Page
- Animated checkmark
- Order ID, date, customer details, payment method, itemized receipt
- "What Happens Next" 4-step timeline
- WhatsApp, phone, and email contact links

### Global Features
- Sticky header with scroll shadow
- Slide-in cart sidebar (persisted in `localStorage` across pages)
- Wishlist with count badge (persisted in `localStorage`)
- Search overlay with live product suggestions
- Announcement bar with close button
- Mobile hamburger navigation (slide-in drawer)
- Back-to-top button
- Toast notifications for cart, wishlist, and form actions
- Scroll-triggered fade-in animations (IntersectionObserver)

---

## Tech Stack

| Layer | Technology |
|---|---|
| Markup | HTML5 (semantic elements) |
| Styling | CSS3 (custom properties, Grid, Flexbox, media queries) |
| Interactivity | Vanilla JavaScript (ES6+) |
| Icons | Font Awesome 6.5 |
| Fonts | Google Fonts — Playfair Display (headings) + Inter (body) |
| Images | Unsplash (via URL parameters for responsive sizing) |
| Storage | localStorage (cart, wishlist, order data) |

No build tools, no npm, no frameworks required.

---

## File Structure

```
furniture website/
│
├── index.html                          # Homepage
├── shop.html                           # Product listing
├── product-detail.html                 # Single product
├── checkout.html                       # Checkout + payment
├── order-confirmation.html             # Order success
├── about.html                          # About us
├── contact.html                        # Contact
│
├── style.css                           # All styles (single file)
├── script.js                           # All JavaScript (single file)
│
├── jazz-cash-new-logo-png_seeklogo-613046.png   # JazzCash logo
└── unnamed.jpg                         # EasyPaisa logo
```

---

## Responsive Breakpoints

| Breakpoint | Layout Changes |
|---|---|
| `≤ 1200px` | Products 3-col, footer 2-col, why/team 2-col |
| `≤ 1024px` | Hamburger nav, shop filters collapse, single-column detail/about/contact pages |
| `≤ 768px` | Products 2-col, testimonials stack, full-width cart sidebar, centered hero text |
| `≤ 480px` | Products 1-col, hero buttons full-width stack, newsletter form stacks |

---

## How to Run

No installation needed. Just open `index.html` in any modern browser.

```
Double-click index.html
```

Or serve locally with VS Code Live Server extension for best results.

---

## Demo Promo Code

Enter **`LUXE10`** at checkout for a 10% discount.

---

## Color Palette

| Name | Hex | Usage |
|---|---|---|
| Primary Gold | `#c8a96e` | Buttons, accents, highlights |
| Dark | `#1a1a1a` | Headings, footer background |
| Text | `#444444` | Body text |
| Light | `#f9f6f1` | Section backgrounds |
| Success | `#3cae6e` | Free delivery, confirmations |
| Danger | `#e05454` | Sale badges, errors |

---

## Pages Preview

```
Homepage → Shop → Product Detail → Cart Sidebar → Checkout → Order Confirmation
```

---

© 2026 LuxeWood. Built with HTML, CSS & JavaScript.
