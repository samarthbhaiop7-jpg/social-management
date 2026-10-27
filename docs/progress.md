# TrendPost AI - Progress Log

## Built Features
- **Nika Stern Editorial Landing Page**: High-fashion & creative media art direction landing page (`src/app/page.tsx`) recreated from the reference design (`https://nikastern.framer.media/`), featuring crimson red `#C8102E`, deep obsidian charcoal `#151111`, and off-white ticket aesthetic `#F8F3F0`.
- **Hero & Case Studies Video Integration**: Embedded videos (`/Social_media_icons_moving_tunnel_1080p_20261026200115.mp4` and `/Glass_ribbons_curving_over_clouds_1080p_20261026223544.mp4`) with `autoPlay`, `loop`, `muted`, `playsInline`, and seamless `object-fit: cover` responsiveness.
- **Instagram OAuth Integration**: Official Instagram API / Instagram Login for Business with AES-256-GCM token encryption and CSRF state validation (`/api/auth/[platform]`, `/api/auth/callback/[platform]`).
- **Google & YouTube OAuth 2.0 Integration**: Implemented start and callback route handlers for Google & YouTube Data API v3 (`src/app/api/auth/[platform]/route.ts` & `src/app/api/auth/callback/[platform]/route.ts`) with dual callback routing (`/api/auth/callback/google` & `/api/auth/callback/youtube`), real code-for-token exchange via `https://oauth2.googleapis.com/token`, YouTube channel details lookup, AES-256 token encryption, and dashboard connection listeners.
- **YouTube Connect Direct Route & Production Redirect Resolution**:
  - Connected Channels page (`src/app/dashboard/accounts/page.tsx`): Made the YouTube Connect button an explicit direct link (`<a href="/api/auth/youtube">`) with YouTube brand styling. It navigates straight to Google OAuth and never opens the Guide modal.
  - Integration Guide Modal: Updated to be environment-aware. In production, it exclusively displays the Canonical Production Callback URI (`https://trendpost-ai-five.vercel.app/api/auth/callback/youtube`), and only displays `localhost` if visited on local development.
  - Decoupled `GOOGLE_REDIRECT_URI` and `YOUTUBE_REDIRECT_URI` in both `route.ts` and `callback/route.ts`: Ensured `GOOGLE_REDIRECT_URI` (configured in Vercel) does not override the YouTube callback URI, strictly keeping `/api/auth/callback/youtube` for YouTube and `/api/auth/callback/google` for Google.
  - Enhanced `resolveBaseUrl` in `src/lib/utils.ts` to always resolve to `https://trendpost-ai-five.vercel.app` in production without preview URL drift.
  - Verified compilation via `npm.cmd run build`: 0 errors across all 26 static & dynamic App Router routes.
- **Authentication**: Split-screen SaaS authentication pages (`/auth/login`, `/auth/signup`).
- **Dashboard**: Complete dashboard with navigation, stats, and connected accounts overview (`/dashboard`, `/dashboard/accounts`).
- **Privacy Policy & Data Deletion Page**: Publicly accessible page live at `/privacy`.
- **Production Build & Verification**: Passed `npm run build` with 0 errors across all 26 static/dynamic routes. Verified in browser on desktop and mobile viewports.

## In Progress
- YouTube real credential verification with Google Cloud Console client credentials.
- Terms of Service page (`/terms`).

## Pending
- Terms of Service page (`/terms`).
- Live publishing queue integration with real Meta Graph API & YouTube Data API posting.

## Known Bugs / Notes
- None currently reported.
