# AGENTS.md

## Cursor Cloud specific instructions

### Overview

This is **Noor Collection** (`modest-threads`), an Islamic modest fashion e-commerce frontend built with Next.js 16 (App Router), React 19, Tailwind CSS v4, and Zustand for client-side cart state. There is no backend, database, or authentication — all product data is hardcoded in `src/lib/products.ts`.

### Running the application

- **Dev server:** `npm run dev` (starts on port 3000 with Turbopack)
- **Build:** `npm run build`
- **Lint:** `npm run lint` (ESLint 9 with eslint-config-next)

### Key notes

- No environment variables are required.
- Product images load from `images.unsplash.com` (configured in `next.config.ts` remote patterns). Internet access is needed for images to display.
- The cart is entirely client-side (Zustand store in `src/lib/store.ts`). No persistence between sessions.
- The project uses `npm` as its package manager (lockfile: `package-lock.json`).
- Node.js v18+ is required (v22 works fine).
