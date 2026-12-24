# FreshReefer

A clickable, customer-side reefer booking demo for fruit exporters. All carriers, schedules, rates, receivers and bookings are sample data. No real booking is submitted and no files leave the device.

## Run locally

```sh
bun install
bun run dev
```

## Check

```sh
bun run test --maxWorkers=2
bun run build
```

The app uses React, TypeScript, TanStack Start / Router and Tailwind CSS v4. Fonts are self-hosted.

## Try the demo

1. Sign in with any non-empty email and password.
2. From the dashboard, choose New booking.
3. Search for a route and a cargo-ready date near today, then select a sailing.
4. Choose containers, fill cargo and receiver details, and select a filename or Upload later for each document.
5. Accept the terms and submit the demo booking.
6. Choose Demo: confirm booking, then Track shipment and Demo: next stage.

The dashboard uses the bookings saved in this browser. No invented historical charts or real-time carrier feeds are included. Drafts, login and bookings persist in localStorage. Use Profile → Demo: reset data to restore samples. Clearing browser storage also resets the demo. Uploads retain filenames only; rates and temperatures are illustrative, not operational guidance.
