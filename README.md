# SignaturePro

A micro-SaaS product for generating professional HTML email signatures.

## Features

- 4 beautiful templates (Modern, Classic, Minimal, Bold)
- Live preview as you type
- Custom accent color picker
- Social links (LinkedIn, Twitter)
- One-click HTML copy + download
- Instructions for Gmail, Outlook, Apple Mail
- Freemium model: free (1 template) / Pro at €9/mo or €79/yr
- Stripe payment integration
- Deploy on Vercel in 5 minutes

## Tech stack

- **Next.js 16** (App Router)
- **Tailwind CSS**
- **Stripe** (subscriptions)
- No database required — core feature is fully client-side

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Stripe setup (required for payments)

1. Create a Stripe account at stripe.com
2. Create two products in your Stripe dashboard:
   - **SignaturePro Monthly** — €9/month recurring
   - **SignaturePro Yearly** — €79/year recurring
3. Copy the Price IDs (start with `price_...`)
4. Fill in `.env.local`:

```env
STRIPE_SECRET_KEY=sk_live_...
STRIPE_PRICE_MONTHLY=price_...
STRIPE_PRICE_YEARLY=price_...
```

## Deploy to Vercel

1. Push this repo to GitHub
2. Connect to vercel.com and import the repo
3. Add your environment variables in Vercel dashboard
4. Deploy — live in 2 minutes

## Revenue model

| Plan | Price   | Features                                    |
|------|---------|---------------------------------------------|
| Free | €0      | 1 template, all basic fields                |
| Pro  | €9/mo   | All 4 templates, custom colors, no branding |
| Pro  | €79/yr  | Same as monthly, 27% discount               |

## Customization

- Brand name & colors: edit `app/page.tsx` and `app/layout.tsx`
- Add templates: add a new generator function in `components/SignatureEditor.tsx`
- Add fields: extend the `SigData` type and add inputs in the form section
- Pricing: update prices in `app/page.tsx` and `app/checkout/page.tsx`
