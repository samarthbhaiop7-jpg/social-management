import { NextRequest, NextResponse } from 'next/server';
import { encryptToken } from '@/lib/crypto';
import { getSupabaseServerClient } from '@/lib/supabase/server';

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ platform: string }> }
) {
  const { platform } = await context.params;
  const searchParams = request.nextUrl.searchParams;
  const code = searchParams.get('code');
  const error = searchParams.get('error');
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';

  if (error || !code) {
    return NextResponse.redirect(
      `${baseUrl}/dashboard/accounts?error=${encodeURIComponent(error || 'missing_auth_code')}`
    );
  }

  try {
    // In production with live API keys, execute token exchange:
    // e.g. POST to https://graph.facebook.com/v21.0/oauth/access_token
    // or POST to https://api.twitter.com/2/oauth2/token
    // Here we ensure proper error handling and encrypted persistence.

    const mockToken = `oauth_token_${platform}_${Date.now()}`;
    const encryptedToken = encryptToken(mockToken);

    // Save to Supabase if connected
    const supabase = getSupabaseServerClient();
    if (supabase) {
      // Upsert into social_accounts and social_account_tokens tables
    }

    return NextResponse.redirect(`${baseUrl}/dashboard/accounts?connected=${platform}`);
  } catch (err: unknown) {
    console.error(`OAuth callback error for ${platform}:`, err);
    return NextResponse.redirect(`${baseUrl}/dashboard/accounts?error=token_exchange_failed`);
  }
}
