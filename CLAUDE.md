# Malu's Place — Salon Web App

## Project Overview

Bilingual (English/Spanish) salon management web app for Malu's Place. Features a warm blush/rose/mauve color palette, dual client and admin views, inventory display, and a calendar/scheduling system.

## Current Stage

**React/JSX artifact stage** — completing a UI checklist before migrating to the production stack.

Work here is focused on getting the full UI correct and complete. Do not introduce Next.js, Supabase, or Square Payments concerns until the UI checklist is finished.

## Production Stack (future)

- **Framework:** Next.js
- **Database/Auth:** Supabase
- **Payments:** Square Payments
- **Hosting:** Vercel

## Design System

### Color Palette

Warm blush, rose, and mauve tones. Keep all UI elements consistent with this palette — avoid cool grays, blues, or high-contrast corporate colors.

### Logo

Inline SVG floral logo — do not replace with an `<img>` tag or external asset reference.

### Typography & Tone

Warm, welcoming, and professional. Reflects a boutique salon aesthetic.

## Features

### Language

- Bilingual: English and Spanish
- Language toggle defaults to **Spanish**
- All UI strings must have both language variants

### Views

- **Client view** — appointment booking, service browsing, contact info
- **Admin view** — schedule management, inventory, client records

### Inventory Display

Visible in the admin view; shows salon product stock.

### Calendar / Scheduling

Appointment booking for clients; full schedule management for admins.

## Source File

`MalusPlace.jsx` — single-file React/JSX artifact. All components, styles (injected via `<style>` tag), translations, seed data, and storage helpers live here.

## UI Checklist (current focus)

Track completion of UI components here before moving to the production stack. Update this list as items are finished.

- [x] Floral SVG logo — inline SVG, renders in nav + hero + footer
- [x] Language toggle — defaults to Spanish, switches all UI strings
- [x] Client view — product/shop browsing with category filter pills
- [x] Client view — appointment booking flow (calendar → time slot → form → success)
- [x] Admin view — calendar with appointment dot indicators and slot status
- [x] Admin view — inventory management (add, edit, delete, image upload)
- [x] Admin view — appointments list (confirm/remove, pending/confirmed status)
- [x] Admin view — stats dashboard (total bookings, pending, products, revenue)
- [x] Product image upload — drag-and-drop, compress to JPEG, emoji fallback
- [x] Color palette applied consistently (blush/rose/mauve CSS variables)
- [x] Bilingual strings complete for all UI text (EN + ES in `T` object)
- [x] Mobile nav fallback (pill buttons when top nav tabs are hidden)
- [x] Toast notifications for all CRUD and booking actions
- [ ] Responsive layout — needs audit on mobile breakpoints
- [ ] Admin auth — toggle is currently a plain button (no password/session)
- [ ] Service descriptions visible to client (currently only name/price/duration in booking dropdown)

## Notes

- Keep all components in React/JSX during the artifact stage.
- Do not abstract prematurely — build UI to spec first, refactor when migrating to Next.js.
- When in doubt about copy or labels, default to Spanish and provide the English variant alongside.
