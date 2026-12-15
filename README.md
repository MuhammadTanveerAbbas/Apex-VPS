# ApexVPS

A hosting storefront and marketing site for ApexVPS: Linux VPS, Windows RDP and
dedicated servers, with a Groq powered chat assistant.

Built with Next.js (App Router), React, TypeScript and Tailwind CSS, using
shadcn/ui components on top of Radix UI.

## Requirements

- Node.js 20 or newer (this repo was last run on Node 26)
- pnpm (the lockfile is `pnpm-lock.yaml`)

`pnpm-workspace.yaml` lists the only dependency allowed to run build scripts
(`sharp`, for image optimization), so installs never stop on an "ignored
builds" prompt.

## Quick start

1. Install dependencies:

   ```bash
   pnpm install
   ```

2. Copy the example env file and fill in what you need:

   ```bash
   cp .env.example .env.local
   ```

3. Start the dev server:

   ```bash
   pnpm dev
   ```

   The site runs at http://localhost:3000.

## Scripts

| Command | What it does |
| --- | --- |
| `pnpm dev` | Start the dev server on port 3000 |
| `pnpm build` | Typecheck, then build for production |
| `pnpm start` | Serve the production build |
| `pnpm typecheck` | Run the TypeScript compiler with no output |

## Environment variables

All are optional for a local run, but the chat assistant needs its key.

| Name | Used for |
| --- | --- |
| `GROQ_API_KEY` | Server key for the AI chat assistant (Groq) |
| `GROQ_MODEL` | Optional Groq model id, defaults to `openai/gpt-oss-20b` |
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL |
| `NEXT_PUBLIC_GA_ID` | Google Analytics 4 measurement id |
| `NEXT_PUBLIC_WHMCS_URL` | WHMCS client area URL for checkout links |
| `WHMCS_API_IDENTIFIER` | WHMCS API credential (server only) |
| `WHMCS_API_SECRET` | WHMCS API secret (server only) |

Never commit real keys. `.env` and `.env.*` are ignored by git, except
`.env.example`.

## Project structure

```
src/
├── app/                  # App Router pages, layouts, API routes
│   ├── api/              # chat, contact, newsletter, analytics endpoints
│   ├── pricing/          # Pricing page
│   └── services/         # Services page
├── components/
│   ├── common/           # Header, Footer, ChatWidget, forms
│   ├── pricing/          # Pricing page pieces
│   └── ui/               # The shadcn/ui primitives the app actually uses
├── hooks/                # Custom hooks
├── lib/                  # Data, types, Groq client, WHMCS config
└── proxy.ts              # Next.js 16 proxy (HTTPS redirect)
```

Only the components that are actually used are kept. The app icon and favicon
come from `src/app/icon.tsx` and `src/app/apple-icon.tsx`, which draw the same
server rack mark as the navbar logo in `src/components/common/Logo.tsx`.

## How the chat assistant works

1. The visitor opens `ChatWidget` and sends a message.
2. The widget posts the last messages to `POST /api/chat`.
3. That route validates the payload with Zod, adds the Apex system prompt and
   calls Groq's OpenAI compatible endpoint with streaming on.
4. Groq's server-sent events are converted to a plain text stream, which the
   widget renders token by token.

If `GROQ_API_KEY` is missing the route returns a friendly error and the rest of
the site keeps working.

## Design notes

- Light theme only. There is no dark mode or theme switcher.
- Scrollbars are hidden everywhere with CSS while every scroll container keeps
  working (wheel, touch, keyboard). See the base layer in `src/app/globals.css`.
- The 404 page is standalone: no footer, and it shares the header only.
- The favicon and app icons are generated from `src/app/icon.tsx` and
  `src/app/apple-icon.tsx`, using the same mark as the navbar logo.

## Deployment

`next.config.ts` sets `output: "standalone"`, so the production server can be
shipped as a small self-contained bundle after `pnpm build`. Long lived caching
is applied only to hashed assets under `/_next/static`; pages keep default
caching.

## License

MIT. See `LICENSE`.
