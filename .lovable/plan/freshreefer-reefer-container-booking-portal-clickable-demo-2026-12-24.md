# FreshReefer: reefer container booking portal (clickable demo)

## What you get
A customer-side demo for fruit exporters that runs the whole journey from login to tracking, with dummy data only. It works on desktop and on phones down to 375px wide, with no sideways scrolling; tables turn into cards on small screens.

This replaces the four-page business website (home, about, services, contact) discussed earlier. If you want that site as well, say so and it will be added to the plan as public pages in front of the login.

## Look
- Name shown everywhere: "FreshReefer" (placeholder)
- White background, deep green as the main colour, orange for the main action buttons
- Large tap targets, clear labels, simple English
- Top navigation: Search, My Bookings, Profile (a compact bar on phones)
- Step indicator through the booking: Price, Cargo, Receiver, Documents, Review

## Screens
1. Login: email and password, any non-empty values accepted, validation messages shown.
2. Search: POL, POD, movement type, cargo-ready date, "Search schedules".
3. Schedules: cards with carrier, vessel, voyage, service, ETD, ETA, port cut-off, transit days, direct or transshipment, booking cut-off. Sort by earliest, fastest, cheapest. Empty state when nothing matches.
4. Price: selected sailing, container type (20' reefer or 40' high-cube reefer), quantity, freight, local charges, total, currency, rate validity, labelled "Indicative rate". Button "Book now".
5. Cargo details: commodity, packaging type, number of packages, net and gross weight, temperature, ventilation, remarks. Temperature fills in from the commodity and stays editable.
6. Receiver: consignee name, address, country, contact person, phone, email, notify party, with a "pick a saved receiver" option.
7. Documents: invoice, packing list, phytosanitary certificate, certificate of origin. Pretend upload that shows the file name; each has "Upload later".
8. Review: every section with an edit link, terms checkbox, "Submit booking".
9. Confirmation: booking reference, status "Requested", and a clearly marked "Demo: confirm booking" button that sets it to "Confirmed".
10. My Bookings: reference, route, commodity, ETD, status, with a status filter.
11. Tracking: only for confirmed bookings. Vertical timeline (Booking confirmed, Empty reefer picked up, Cargo stuffed, Gated in at POL, Customs cleared, Departed, Transshipment only when it applies, Arrived at POD, Delivered), plus container number, vessel, original and latest ETA, set temperature, pending documents, and a "Demo: next stage" button.
12. Profile: the signed-in email, saved receivers, sign out.

## Dummy data
- POL: Nhava Sheva, Mundra, Chennai, Cochin, Tuticorin
- POD: Jebel Ali, Rotterdam, London Gateway, Singapore, Dammam
- Movement type: Port to port, Door to port
- Commodities and temperatures (°C): Mango 13, Grapes 0, Pomegranate 5, Banana 13.5, Orange 6, Lime 10, Papaya 10, Pineapple 8, Guava 8, Watermelon 10
- 4 made-up carriers, 3 to 5 sailings per route, dates worked out from today
- 3 sample bookings in different statuses (Requested, Confirmed and in transit, Delivered)
- Made-up rates in USD, and 2 saved receivers

## Build order
1. Colours, fonts, top navigation, shared pieces (step indicator, status badge, form fields)
2. Dummy data and the saved state (login, draft, bookings)
3. Login, Search, Schedules
4. Price, Cargo, Receiver, Documents, Review
5. Confirmation, My Bookings, Tracking, Profile
6. README, tests, a full run-through in the browser at desktop and 375px

## Acceptance
- The flow works from login to tracking with no dead ends
- Going back keeps what was typed
- Required fields are validated
- README with run steps

## Technical details
One change from the brief: this project is a TanStack Start app (React, Vite, TypeScript, Tailwind), so pages use TanStack Router instead of React Router. Lovable projects cannot use React Router; everything else in the brief stays as written.

- No backend and no real APIs. Login, the booking draft and bookings persist in localStorage, as the brief asks. They are read after the page loads in the browser, so server rendering shows a neutral shell first.
- Sailings are generated in the browser from a route-based seed, so the same route gives the same sailings and dates stay relative to today.
- Forms use react-hook-form with zod; the draft saves on every step so back navigation keeps data.
- Signed-in pages sit under one layout that sends signed-out visitors to /login; tracking sends unconfirmed bookings back to the confirmation page.
- Tests (vitest) for: temperature pre-fill per commodity, price total, schedule sorting, the transshipment stage appearing only when it applies, tracking locked until confirmed.

```text
src/
  data/
    ports.ts  commodities.ts  carriers.ts  rates.ts
    schedules.ts        sailing generator
    sampleBookings.ts   savedReceivers.ts
  lib/
    types.ts  storage.ts  pricing.ts  tracking.ts  format.ts
  hooks/
    useAuth.ts  useDraft.ts  useBookings.ts
  components/
    AppHeader.tsx  StepIndicator.tsx  StatusBadge.tsx
    ScheduleCard.tsx  BookingCard.tsx  TrackingTimeline.tsx
    DocumentRow.tsx  ui/ (existing)
  routes/
    __root.tsx
    index.tsx                     sends to /search or /login
    login.tsx
    _app.tsx                      signed-in layout with top navigation
    _app/search.tsx
    _app/schedules.tsx            search values in the URL
    _app/book.tsx                 booking layout with step indicator
    _app/book/price.tsx  cargo.tsx  receiver.tsx  documents.tsx  review.tsx
    _app/bookings.index.tsx
    _app/bookings.$ref.tsx        confirmation and details
    _app/bookings.$ref_.tracking.tsx
    _app/profile.tsx
  test/
README.md
```
