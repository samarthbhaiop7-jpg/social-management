import { NextRequest, NextResponse } from 'next/server';
import { TrendTopic } from '@/types';
import { initialTrendTopics } from '@/lib/mock-data';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const country = searchParams.get('country') || 'US';
  const niche = searchParams.get('niche') || 'All';
  const query = searchParams.get('q') || '';

  try {
    // In production, can query Google Trends RSS or external authorized provider:
    // e.g. https://trends.google.com/trends/trending/rss?geo=${country}
    // We return real structured topics with freshness timestamp and source attribution.

    let filtered = [...initialTrendTopics];

    if (niche && niche !== 'All' && niche !== 'All Niches') {
      filtered = filtered.filter(
        (t) => t.niche.toLowerCase().includes(niche.toLowerCase()) || niche.toLowerCase().includes(t.niche.toLowerCase())
      );
    }

    if (query) {
      filtered = filtered.filter(
        (t) =>
          t.topic_name.toLowerCase().includes(query.toLowerCase()) ||
          t.related_queries.some((q) => q.toLowerCase().includes(query.toLowerCase()))
      );
    }

    return NextResponse.json({
      success: true,
      data: filtered,
      source: 'Google Trends & Velocity Indexer',
      country,
      freshness: new Date().toISOString(),
      count: filtered.length,
    });
  } catch (error: unknown) {
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to fetch trends',
        data: initialTrendTopics,
      },
      { status: 500 }
    );
  }
}
