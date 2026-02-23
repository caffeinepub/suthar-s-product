# Specification

## Summary
**Goal:** Build a minimal, premium storefront for “Suthar’s Product” with two products, product detail pages with an on-site order form, and an on-screen UPI-only order confirmation (no server-side email sending).

**Planned changes:**
- Apply a cohesive earthy, modern premium theme (warm wood browns, beige/off-white, charcoal), generous whitespace, subtle shadows, and calm hover/scroll animations across the site.
- Add routing and navigation for Home, Products, two Product Detail routes, Contact, and Order Confirmation.
- Create a Home hero with a large wood/product-themed image, tagline “Crafted in Wood. Designed with Soul.”, and CTAs “View Products” and “Order Now”.
- Implement a Products page with exactly two premium product cards (Parametric Wall Art, Wooden Lamp) showing image, name, short description, price, and an “Order via Email” button, with navigation to details.
- Build Product Detail pages with a large image gallery, description, material details, dimensions, and prominent price.
- Add an on-site Order Form on Product Detail pages (Name, Phone, Email, Address, auto-filled Product Name, Quantity) with validation and submission to Order Confirmation.
- Implement Order Confirmation & Payment screen with the exact confirmation message, UPI ID 7340565016@ybl, and a readable UPI QR code; clearly indicate UPI-only (no COD).
- Implement mailto-based “Order via Email” and Contact form fallback emails to gtmaster114@gmail.com with prefilled subject/body fields (no email service).
- Ensure mobile-first responsive layout, semantic/accessible markup and forms, optimized images, and per-route title/meta basics.
- Add and reference static generated assets under frontend/public/assets/generated (hero, product images, subtle wood texture, UPI QR code).

**User-visible outcome:** Users can browse a premium-themed storefront, view two products with detailed galleries, place an order via an on-site form and see UPI payment instructions with a QR code, or use mailto-based ordering/contact as a fallback.
