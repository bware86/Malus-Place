# Malu's Place — To-Do List

## UI Polish (finish before production migration)

- [ ] Responsive layout audit — test and fix mobile breakpoints throughout
- [ ] Admin auth — replace plain toggle button with a password prompt / session gate
- [x] Service descriptions — show description text to clients in the booking dropdown or as a detail panel

## Client View

- [ ] Contact info section — address, phone, hours, social links
- [x] Bio page — stylist bio with photo carousel (EN + ES)
- [x] Services overview page — admin-managed services tab with add/edit/delete
- [x] Logo and site name link back to home (Shop tab)

## Admin View

- [x] Client records tab — list of clients with appointment history and stylist notes
- [x] Notes per client — add/edit stylist notes on each client profile
- [x] Services management — add, edit, delete services (replaces hardcoded list)
- [x] On sale — mark products on sale, set sale price, auto-calculates % off with slashed original price
- [ ] Block off time — admin can mark a slot as unavailable without it being a booking

## Booking Flow

- [ ] Booking confirmation email / SMS — notify client when appointment is confirmed
- [ ] Cancel / reschedule flow for clients — let clients modify their own pending requests
- [ ] Date validation — prevent booking on days the salon is closed (e.g., Sundays)

## Production Migration

- [ ] Set up Next.js project and migrate `MalusPlace.jsx` into the app router structure
- [ ] Connect Supabase — replace `localStorage` with Supabase DB for inventory and appointments
- [ ] Supabase Auth — implement real admin login (email/password or magic link)
- [ ] Square Payments integration — add payment flow for deposits or full payment at booking
- [ ] Deploy to Vercel — configure environment variables and production build
- [ ] Custom domain — point salon domain to Vercel deployment

## QA / Accessibility

- [ ] Keyboard navigation audit — all interactive elements reachable via Tab/Enter
- [ ] Screen reader labels — add `aria-label` where icon-only or emoji buttons are used
- [ ] Color contrast check — verify text meets WCAG AA against blush/mauve backgrounds
- [ ] Cross-browser test — Chrome, Safari, Firefox, and mobile Safari
