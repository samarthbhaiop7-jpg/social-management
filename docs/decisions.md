# TrendPost AI - Architecture Decision Records (ADRs)

## ADR-001: Next.js App Router for Full-Stack Architecture
- **Date**: 2026-10-23
- **Decision**: Use Next.js 16 (App Router, Turbopack, React 19) for unified frontend and backend API route handlers.
- **Reason**: Single codebase for marketing landing page, authenticated dashboard, and OAuth route handlers.

## ADR-002: Server-Side AES-256-GCM Token Encryption
- **Date**: 2026-10-23
- **Decision**: Encrypt all OAuth access tokens using AES-256-GCM (`src/lib/crypto.ts`) prior to storage in database or session cookies.
- **Reason**: Protect sensitive social media access tokens at rest. Never expose raw access tokens to client-side bundles or frontend DOM.

## ADR-003: Public Privacy Policy & Meta Data Deletion Compliance
- **Date**: 2026-10-25
- **Decision**: Implement a publicly accessible, unauthenticated `/privacy` route matching TrendPost AI's clean editorial aesthetic.
- **Reason**: Comply with Meta Platform Terms, Instagram API data usage guidelines, GDPR/CCPA requirements, and provide transparent user instructions for data deletion and token revocation.
- **Contact & Retention**: `privacy@trendpost.ai`, with immediate token revocation upon disconnect and 30-day permanent record purge.

## ADR-004: Nika Stern Editorial Aesthetic Recreation
- **Date**: 2026-10-26
- **Decision**: Recreate the Nika Stern editorial portfolio aesthetic for the main landing page (`src/app/page.tsx`), decomposing it into small (<150 lines), reusable, strictly typed components under `src/components/editorial/`.
- **Reason**: Translates the high-fashion, editorial art direction aesthetic into an elite creative social media SaaS. Retains all existing backend routes, OAuth flow, Supabase auth, and dashboard systems while dramatically elevating visual impact.

## ADR-005: Google & YouTube OAuth 2.0 Integration with Dual Callback Routing
- **Date**: 2026-10-26
- **Decision**: Implement full Google & YouTube OAuth 2.0 authorization with dual callback support (`/api/auth/callback/google` and `/api/auth/callback/youtube`). Request `access_type=offline` and `prompt=consent` to acquire long-lived refresh tokens, query YouTube Data API v3 for channel metadata, encrypt tokens at rest using AES-256-GCM, and preserve the existing Instagram/Meta pipeline.
- **Reason**: Allows seamless connection of YouTube channels without hardcoding a single callback variant, preventing mismatch errors in Google Cloud Console.

## ADR-006: Deterministic Canonical Domain Resolution for Production OAuth
- **Date**: 2026-10-28
- **Decision**: Centralize domain and redirect URI resolution in `resolveBaseUrl(request)`. Specifically lock non-localhost traffic to canonical production domain `https://trendpost-ai-five.vercel.app` (or `NEXT_PUBLIC_APP_URL` / `VERCEL_PROJECT_PRODUCTION_URL`), and decouple the "Connect" CTA button completely from modal popups so it directly triggers the server OAuth start route.
- **Reason**: Eliminates OAuth redirect URI mismatch errors triggered by dynamic Vercel preview deployment hashes, and prevents UI modals from intercepting direct OAuth flows.
