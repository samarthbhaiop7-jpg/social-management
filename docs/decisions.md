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
