# Rugre — rugre-bake

Organic bakery shop. TanStack Start (Lovable template), Tailwind, deployed on Netlify.

## Verify changes

```bash
bunx vite build      # regenerates src/routeTree.gen.ts — run BEFORE tsc on new routes
bunx tsc --noEmit
bunx eslint <files>
bunx prettier --write <files>   # always run — prettier diffs are common
```

Dev server: `bun run dev`.

## Conventions

- **i18n — Shona-only deploy**: every UI string needs both `en` and `sn` (Shona) in `src/lib/translations.ts` — `const sn: typeof en` enforces key parity at compile time. `useLanguage()` lives in `src/lib/language.tsx`; the provider is pinned to `sn` (en dict is kept for reference/fallback). `LanguageSwitch` exists but is NOT rendered — restore it in `SiteHeader` + the stored-language read in `LanguageProvider` to re-enable English. Product names/blurbs localize via `productName()`/`productBlurb()`/`productNameFromName()` with English fallback from the product record. All pages are bilingual including privacy/terms (`legal` dict section). Careers role titles use the English string as the stable form value — `translations.en.careers` is the source of truth for submitted values, localized titles render by index.
- **Products**: `src/lib/products.ts` — keyed by `id` (slug) and `name`; `pairs` field drives "Goes well with" on `/bake/:productId` pages. `pairsFor()` exists for future cart recommendations.
- **Icons only** for products (Lucide) — no product photos.
- **Cart**: `src/lib/cart.tsx`, localStorage `rugre-cart`, items keyed by product `name`. Minimum order `MIN_ORDER_TOTAL` ($20, all orders) in `src/lib/products.ts` — checkout gated on it before auth.
- **Accounts**: `src/lib/auth.tsx` — browser-only dev store (`rugre-users`, SHA-256 password hash, orders/address/phone/card last4). Not real auth; swap internals for Supabase/Auth.js later, keep the API.
- **Orders**: checkout posts to `/api/submit` (`src/routes/api/submit.ts`) → Resend email. No `RESEND_API_KEY` = dev mode (logs, succeeds). Netlify env: `RESEND_API_KEY`, `EMAIL_TO`, `EMAIL_FROM`. Orders also record to the signed-in browser account; the account page shows only the last 3 (matches the production fetch limit).
- **Captcha**: `FarmCaptcha` + `src/lib/captcha.ts` — checkout and contact forms require it.
- **Card section is dev-only** — validated locally (Luhn/expiry), never sent anywhere. Account stores brand/last4/expiry only.
- Commit messages: plain, no signature trailers.
