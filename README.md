# Nelvo Peptides — starter website

A responsive Next.js App Router starter inspired by the supplied homepage screenshot. It uses a blue gradient and white palette, animated molecular artwork, a responsive navigation bar, catalogue filters, a client-side demo cart, a wishlist toggle, an age confirmation gate, and informational pages.

## Requirements

- Node.js 20.9 or newer
- npm

## Install and run

```bash
npm install
npm run dev
```

Open http://localhost:3000. For a production build use `npm run build` and `npm run start`.

## Pages included

`/` Home · `/products` Products · `/collections` Collections · `/blog` Blog · `/about` About · `/shipping` Shipping · `/contact` Contact · `/quality` Quality protocol · `/wishlist` Wishlist · `/cart` Cart · `/account` Account · `/terms` Terms · `/disclaimer` Disclaimer · `/research-use` Research use policy.

## Project structure

```text
Nelvo-peptides/
├── public/                         # Add your logo, product photography and COA PDFs here
├── src/
│   ├── app/
│   │   ├── (pages)/                 # One folder per route
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/                  # Header, footer, hero, product cards, age gate
│   ├── data/                        # Demo catalogue content
│   └── lib/                         # Cart and wishlist browser storage helpers
├── next.config.ts
├── package.json
└── tsconfig.json
```

## Main interactions

- The 21+ confirmation is remembered in local storage. The exit action leads to a neutral page.
- Catalogue filters, size selectors, cart quantity controls, and wishlist buttons work in the browser using local storage.
- Guest checkout at `/checkout` accepts test details for a single Indian shipping and billing address. Catalogue prices are sample INR amounts stored in paise. All orders are unpaid and no shipments are created.
- Contact form validates required fields and shows a local success state; connect an email or CRM endpoint for delivery.

## Sandbox checkout

Use localhost or HTTPS for the browser cart. No credentials are needed. Run `node --test tests/checkout.test.cjs` against the local server on port 3000 (or set `TEST_PORT`). The tests record a sample order.

The Node server needs a private writable working directory supporting hard links. It stores unpaid summaries and retry fingerprints in `.demo-orders/`, outside the public directory. Customer details are validated but omitted from the saved record. A browser cookie opens the most recent confirmation for 24 hours. Records persist until removed. This storage is for a single local demo server.

Optional transactional email uses the [Resend Send Email API](https://resend.com/docs/api-reference/emails/send-email). Set server variables `RESEND_API_KEY`, `RESEND_FROM` (verified sender) and `DEMO_EMAIL_TO` (your test inbox) in `.env.local` and restart. Only a new demo order entered with that exact email can send a confirmation. Delivery failure does not undo an order. Leave these unset to disable email.

Before taking live orders, choose a compliant payment provider. Implement its server adapter in `src/lib/server/payment.ts`, authenticated payment notifications and idempotent state updates. Verify the captured status, order reference, amount and currency with the provider before recording payment. Replace file storage with a durable transactional database and add access controls, retention, rate limiting, fulfilment and delivery retries. Review prices, taxes, shipping and customer data handling. Update the sandbox UI and email templates only after live processing is ready.

## Before publishing

Replace demo copy and data with verified business information. Confirm applicable Indian laws and obtain legal review for product classification, advertising, age restrictions, privacy, terms, payment and fulfilment. The template does not establish that a product is lawful or suitable for any use. All research listings should be clearly labelled for laboratory research only and not for human or animal consumption. Do not publish unsupported purity, testing, shipping, efficacy, medical or certification claims. Never put private keys in frontend code.
