import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { NextRequest } from "next/server";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatNumber(num: number): string {
  if (num >= 1_000_000) {
    return (num / 1_000_000).toFixed(1) + "M";
  }
  if (num >= 1_000) {
    return (num / 1_000).toFixed(1) + "K";
  }
  return num.toString();
}

export function formatDate(dateString: string | Date): string {
  const date = typeof dateString === "string" ? new Date(dateString) : dateString;
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

/**
 * Resolves the canonical base URL for OAuth start & callback redirects.
 * - When running on localhost, keeps localhost so local testing never redirects to production.
 * - In deployed environments, uses NEXT_PUBLIC_APP_URL, VERCEL_PROJECT_PRODUCTION_URL, or canonical domain.
 * - Never defaults to localhost in production.
 */
export function resolveBaseUrl(request: NextRequest): string {
  const host = request.headers.get("x-forwarded-host") || request.headers.get("host");
  const proto =
    request.headers.get("x-forwarded-proto") ||
    (host?.includes("localhost") || host?.includes("127.0.0.1") ? "http" : "https");

  // 1. Keep localhost origin for local dev/testing
  if (host && (host.includes("localhost") || host.includes("127.0.0.1"))) {
    return `${proto}://${host}`;
  }

  // 2. Use configured production URL if present
  if (process.env.NEXT_PUBLIC_APP_URL && !process.env.NEXT_PUBLIC_APP_URL.includes("localhost")) {
    return process.env.NEXT_PUBLIC_APP_URL.replace(/\/+$/, "");
  }

  // 3. Vercel canonical production domain
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL.replace(/\/+$/, "")}`;
  }

  // 4. If on a preview deployment or any other host in production, default to canonical production domain
  if (host && host.endsWith('.vercel.app') && !host.startsWith('trendpost-ai-five')) {
    return "https://trendpost-ai-five.vercel.app";
  }

  // 5. Fallback to current deployment host
  if (host) {
    return `${proto}://${host}`;
  }

  return "https://trendpost-ai-five.vercel.app";
}
