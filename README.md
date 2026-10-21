# TrendPost AI — Omnichannel Social Media Publishing & AI Trend Discovery SaaS

> **"Create Once. Publish Everywhere."**  
> Discover breakout trends with real-time velocity metrics, synthesize multi-angle hooks and scripts with AI, and distribute content across 100+ social accounts from one unified command center.

---

## 🚀 Key Features

### 1. Workflow A: Publish My Own Content
- **Universal Content Composer**: Drag-and-drop file upload for high-resolution images & 4K video.
- **Platform-Specific Adaptations**: Customize captions per network (e.g. 280-char X limits vs 3,000-char LinkedIn).
- **Multi-Account Bulk Dispatch**: Select dozens or hundreds of accounts with 1-click toggles.
- **Interactive Multi-Device Previews**: Realistic live mockups for Instagram Reels, X (Twitter) cards, LinkedIn posts, and YouTube Shorts.
- **Pre-Submission Summary Modal**: Idempotency-key validation and queue dispatch confirmation.

### 2. Workflow B: Discover Trends & Create With AI
- **Google Trends & Velocity Indexer**: Real-time topic research across 12+ industry niches (Tech, Real Estate, Finance, Gaming, Fitness, Business, etc.).
- **Trend Direction & Momentum**: Spot breakout velocity (+340%) and search volume before saturation.
- **AI Content Studio**: Generates opening hooks, scene-by-scene video scripts with visual cues, captions, hashtag clusters, and carousel slide outlines.
- **Multilingual Support**: High-conversion generation in English and Hindi (हिंदी).
- **Brand Kit Voice Injection**: Automatically injects your workspace tone, audience persona, and standard call-to-actions.

### 3. Multi-Platform Publishing Engine
- **Asynchronous Delivery Queue**: Jobs are processed independently per social channel (`/dashboard/queue`).
- **No Fake Statuses**: Real states (`Draft`, `Scheduled`, `Queued`, `Uploading`, `Processing`, `Published`, `Failed`, `Needs Reconnection`).
- **Audit Logs & Retry Mechanism**: Failed jobs can be inspected for raw HTTP provider errors and retried individually or in bulk.
- **Idempotency Protection**: Ensures duplicate posts are never dispatched to social APIs.

### 4. Enterprise Architecture & Workspace Isolation
- **13 Persistent Pages**: Overview, Connected Accounts, Create Post, AI Trend Discovery, AI Content Studio, Publishing Calendar, Publishing Queue, Analytics, Media Library, Brand Kit, Team Workspace, Billing & Usage, Settings.
- **Supabase PostgreSQL & Auth**: Complete normalized SQL schema with Row Level Security (RLS) policies.
- **AES-256-GCM Token Encryption**: Server-side encryption for all OAuth access tokens and refresh tokens.
- **Zero-Friction Local Sandbox**: Runs immediately out-of-the-box with rich seed data even before external API keys are configured.

---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | Next.js 16 (App Router, Turbopack, React 19) |
| **Language** | TypeScript (Strict mode) |
| **Styling** | Tailwind CSS v4 (Dark-first modern SaaS theme) |
| **Database** | Supabase PostgreSQL 15+ (with RLS & SQL migrations) |
| **Authentication** | Supabase Auth (Session management, password reset, verification) |
| **AI Text Engine** | Google Gemini 2.0 / OpenAI GPT-4o adapter |
| **Token Security** | AES-256-GCM authenticated encryption |
| **Icons** | Custom SVG Platform Icons + Lucide React |

---

## 📦 Getting Started

### 1. Prerequisites
- Node.js 20+ installed
- npm or pnpm

### 2. Install Dependencies
```bash
npm install
```

### 3. Environment Variables
Copy the example environment configuration:
```bash
cp .env.example .env.local
```

Fill in your provider credentials in `.env.local`:
```env
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Supabase Auth & Database
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# Security & Token Encryption (32-character secret)
TOKEN_ENCRYPTION_SECRET=trendpost_super_secure_encryption_key_32bytes!

# AI Providers
GEMINI_API_KEY=
OPENAI_API_KEY=

# Social Media OAuth (Meta, Google, X, TikTok, LinkedIn, Pinterest)
META_CLIENT_ID=
META_CLIENT_SECRET=
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
TWITTER_CLIENT_ID=
TWITTER_CLIENT_SECRET=
TIKTOK_CLIENT_KEY=
TIKTOK_CLIENT_SECRET=
LINKEDIN_CLIENT_ID=
LINKEDIN_CLIENT_SECRET=
PINTEREST_APP_ID=
PINTEREST_APP_SECRET=
```

### 4. Database Setup (Supabase)
Execute the migration file located at:
```bash
supabase/migrations/20261021_001_initial_schema.sql
```
in your Supabase SQL Editor. This initializes all 18 tables:
- `profiles`
- `workspaces`
- `workspace_members`
- `social_accounts`
- `social_account_tokens`
- `brand_kits`
- `media_assets`
- `posts`
- `post_variants`
- `publishing_jobs`
- `publishing_attempts`
- `trend_topics`
- `ai_generations`
- `analytics_snapshots`
- `subscriptions`
- `usage_records`
- `audit_logs`

### 5. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view the public landing page or visit [http://localhost:3000/dashboard](http://localhost:3000/dashboard) to explore the workspace.

### 6. Production Build
```bash
npm run build
npm run start
```

---

## 🔐 Official Social Media OAuth Setup Guide

### 1. Meta (Instagram & Facebook Pages)
1. Go to [Meta for Developers](https://developers.facebook.com/).
2. Create a Business App and add the **Instagram Graph API** and **Facebook Pages API** products.
3. Set OAuth Redirect URI: `http://localhost:3000/api/auth/callback/meta` (or your production domain).
4. Request permissions: `instagram_basic`, `instagram_content_publish`, `instagram_manage_insights`, `pages_show_list`, `pages_manage_posts`.

### 2. YouTube (Google Cloud Console)
1. Go to [Google Cloud Console](https://console.cloud.google.com/).
2. Enable the **YouTube Data API v3**.
3. Create an OAuth 2.0 Client ID (Web Application) and set authorized redirect URI: `http://localhost:3000/api/auth/callback/google`.
4. Scopes: `https://www.googleapis.com/auth/youtube.upload`, `https://www.googleapis.com/auth/youtube.readonly`.

### 3. X / Twitter
1. Go to [X Developer Portal](https://developer.x.com/).
2. Create an App under a Project with OAuth 2.0 (Confidential Client with PKCE).
3. Set Callback URI: `http://localhost:3000/api/auth/callback/twitter`.
4. Scopes: `tweet.read`, `tweet.write`, `users.read`, `offline.access`.

### 4. TikTok
1. Go to [TikTok for Developers](https://developers.tiktok.com/).
2. Register an app with the **Content Posting API**.
3. Set Redirect URI: `http://localhost:3000/api/auth/callback/tiktok`.
4. Scopes: `video.upload`, `video.publish`, `user.info.basic`.

### 5. LinkedIn
1. Go to [LinkedIn Developer Portal](https://www.linkedin.com/developers/).
2. Add the **Share on LinkedIn** and **Sign In with LinkedIn** products.
3. Set Redirect URI: `http://localhost:3000/api/auth/callback/linkedin`.
4. Scopes: `w_member_social`, `r_organization_social`, `w_organization_social`.

### 6. Pinterest
1. Go to [Pinterest Developers](https://developers.pinterest.com/).
2. Create an app and enable the **Pins API v5**.
3. Set Redirect URI: `http://localhost:3000/api/auth/callback/pinterest`.
4. Scopes: `boards:read`, `pins:read`, `pins:write`.

---

## ⚡ Background Publishing Queue Architecture

- **Worker Endpoint**: `POST /api/queue/process`
- **Cron Setup (e.g. Vercel Cron or Supabase Edge Function)**:
  Configure a recurring cron trigger (every 1-5 minutes) passing the header `Authorization: Bearer <CRON_SECRET>`.
- The worker executes overdue jobs from `publishing_jobs`, verifies idempotency, publishes via provider APIs, records HTTP attempt logs in `publishing_attempts`, and marks jobs as `published` or `failed`.

---

## 📄 License
MIT © TrendPost AI.
