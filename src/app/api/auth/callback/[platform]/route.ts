import { NextRequest, NextResponse } from 'next/server';
import { encryptToken } from '@/lib/crypto';
import { getSupabaseServerClient } from '@/lib/supabase/server';
import { resolveBaseUrl } from '@/lib/utils';

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ platform: string }> }
) {
  const { platform } = await context.params;
  const searchParams = request.nextUrl.searchParams;
  const code = searchParams.get('code');
  const error = searchParams.get('error');
  const errorReason = searchParams.get('error_reason');
  const errorDescription = searchParams.get('error_description');
  const baseUrl = resolveBaseUrl(request);

  // 1. Handle error responses returned by OAuth provider
  if (error || errorDescription || errorReason) {
    const message = errorDescription || errorReason || error || 'OAuth authorization was cancelled or denied.';
    return NextResponse.redirect(
      `${baseUrl}/dashboard/accounts?error=oauth_denied&message=${encodeURIComponent(message)}`
    );
  }

  // 2. Check for missing authorization code
  if (!code) {
    return NextResponse.redirect(
      `${baseUrl}/dashboard/accounts?error=missing_auth_code&message=${encodeURIComponent(
        'No authorization code was received from provider.'
      )}`
    );
  }

  try {
    // -------------------------------------------------------------
    // INSTAGRAM API OAUTH FLOW (Official Instagram Login for Business)
    // -------------------------------------------------------------
    if (platform === 'instagram') {
      const appId =
        process.env.INSTAGRAM_APP_ID ||
        process.env.META_APP_ID ||
        process.env.META_CLIENT_ID;
      const appSecret =
        process.env.INSTAGRAM_APP_SECRET ||
        process.env.META_APP_SECRET ||
        process.env.META_CLIENT_SECRET;
      // Canonical HTTPS Redirect URI (strictly trimmed, no trailing slash)
      const rawRedirect =
        process.env.INSTAGRAM_REDIRECT_URI || `${baseUrl}/api/auth/callback/instagram`;
      const redirectUri = rawRedirect.trim().replace(/\/+$/, '');

      if (!appId || !appSecret) {
        return NextResponse.redirect(
          `${baseUrl}/dashboard/accounts?error=missing_instagram_credentials&message=${encodeURIComponent(
            'INSTAGRAM_APP_ID or INSTAGRAM_APP_SECRET is not configured in .env.local.'
          )}`
        );
      }

      // Clean authorization code (Instagram often appends '#_' to the callback URI)
      const cleanCode = code ? code.replace(/#_$/, '') : '';

      let accessToken = '';
      let tokenExpiresIn = 5184000; // ~60 days default
      let igAccountId = '';
      let igUsername = '';
      let igName = '';
      let igProfilePic = '';
      let igFollowers = 0;

      // Primary Flow: Official Instagram API Token Exchange (POST https://api.instagram.com/oauth/access_token)
      try {
        const formData = new URLSearchParams();
        formData.append('client_id', appId);
        formData.append('client_secret', appSecret);
        formData.append('grant_type', 'authorization_code');
        formData.append('redirect_uri', redirectUri);
        formData.append('code', cleanCode);

        const tokenRes = await fetch('https://api.instagram.com/oauth/access_token', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: formData.toString(),
        });
        const tokenData = await tokenRes.json();

        if (tokenRes.ok && tokenData.access_token) {
          const shortLivedToken = tokenData.access_token;
          igAccountId = tokenData.user_id ? String(tokenData.user_id) : '';

          // Exchange short-lived token for long-lived Instagram token (60-day token)
          try {
            const longTokenUrl = new URL('https://graph.instagram.com/access_token');
            longTokenUrl.searchParams.set('grant_type', 'ig_exchange_token');
            longTokenUrl.searchParams.set('client_secret', appSecret);
            longTokenUrl.searchParams.set('access_token', shortLivedToken);

            const longRes = await fetch(longTokenUrl.toString(), { method: 'GET' });
            const longData = await longRes.json();
            if (longRes.ok && longData.access_token) {
              accessToken = longData.access_token;
              tokenExpiresIn = longData.expires_in || 5184000;
            } else {
              accessToken = shortLivedToken;
            }
          } catch (e) {
            console.warn('Long-lived Instagram token exchange warning, using short-lived:', e);
            accessToken = shortLivedToken;
          }

          // Fetch Instagram User Profile via Instagram Graph API
          try {
            const igMeUrl = new URL('https://graph.instagram.com/v21.0/me');
            igMeUrl.searchParams.set(
              'fields',
              'id,user_id,username,name,account_type,profile_picture_url'
            );
            igMeUrl.searchParams.set('access_token', accessToken);

            const igMeRes = await fetch(igMeUrl.toString());
            const igMeData = await igMeRes.json();

            if (igMeData?.username) {
              igAccountId = igMeData.user_id || igMeData.id || igAccountId;
              igUsername = igMeData.username;
              igName = igMeData.name || igMeData.username;
              igProfilePic = igMeData.profile_picture_url || '';
            }
          } catch (e) {
            console.warn('Failed to fetch Instagram profile details:', e);
          }
        } else {
          console.warn('Instagram API Token Exchange did not succeed, attempting Meta Graph fallback:', tokenData);
        }
      } catch (err) {
        console.warn('Direct Instagram API token exchange attempt error:', err);
      }

      // Secondary Flow (Fallback): Meta Facebook Graph API (Facebook Login for Business linked page)
      if (!accessToken || !igAccountId) {
        try {
          const fbTokenUrl = new URL('https://graph.facebook.com/v21.0/oauth/access_token');
          fbTokenUrl.searchParams.set('client_id', appId);
          fbTokenUrl.searchParams.set('redirect_uri', redirectUri);
          fbTokenUrl.searchParams.set('client_secret', appSecret);
          fbTokenUrl.searchParams.set('code', cleanCode);

          const fbTokenRes = await fetch(fbTokenUrl.toString(), { method: 'GET' });
          const fbTokenData = await fbTokenRes.json();

          if (fbTokenRes.ok && fbTokenData.access_token) {
            let fbToken = fbTokenData.access_token;
            // Exchange for long-lived
            try {
              const longTokenUrl = new URL('https://graph.facebook.com/v21.0/oauth/access_token');
              longTokenUrl.searchParams.set('grant_type', 'fb_exchange_token');
              longTokenUrl.searchParams.set('client_id', appId);
              longTokenUrl.searchParams.set('client_secret', appSecret);
              longTokenUrl.searchParams.set('fb_exchange_token', fbToken);

              const longTokenRes = await fetch(longTokenUrl.toString(), { method: 'GET' });
              const longTokenData = await longTokenRes.json();
              if (longTokenRes.ok && longTokenData.access_token) {
                fbToken = longTokenData.access_token;
                tokenExpiresIn = longTokenData.expires_in || 5184000;
              }
            } catch (e) {}

            // Find Instagram business account linked to Pages
            const pagesUrl = new URL('https://graph.facebook.com/v21.0/me/accounts');
            pagesUrl.searchParams.set(
              'fields',
              'id,name,access_token,instagram_business_account{id,username,name,profile_picture_url,followers_count}'
            );
            pagesUrl.searchParams.set('access_token', fbToken);

            const pagesRes = await fetch(pagesUrl.toString());
            const pagesData = await pagesRes.json();

            if (pagesData?.data && Array.isArray(pagesData.data)) {
              for (const page of pagesData.data) {
                if (page.instagram_business_account) {
                  const ig = page.instagram_business_account;
                  igAccountId = ig.id;
                  igUsername = ig.username;
                  igName = ig.name || ig.username;
                  igProfilePic = ig.profile_picture_url || '';
                  igFollowers = ig.followers_count || 0;
                  accessToken = page.access_token || fbToken;
                  break;
                }
              }
            }
          }
        } catch (e) {
          console.warn('Fallback Facebook Graph API attempt failed:', e);
        }
      }

      // Check if Instagram account was successfully resolved
      if (!accessToken || !igAccountId) {
        return NextResponse.redirect(
          `${baseUrl}/dashboard/accounts?error=token_exchange_failed&message=${encodeURIComponent(
            'Failed to authorize with Instagram. Ensure your Instagram Professional account is added as a Tester or Admin in Meta Developer Console, and that your redirect URI matches.'
          )}`
        );
      }

      // Securely encrypt the token using AES-256-GCM
      const encryptedToken = encryptToken(accessToken);

      // Persist to Supabase if configured
      const supabase = getSupabaseServerClient();
      if (supabase) {
        try {
          const { data: savedAccount, error: dbError } = await supabase
            .from('social_accounts')
            .upsert(
              {
                platform: 'instagram',
                platform_account_id: igAccountId,
                account_name: igName || igUsername,
                account_handle: `@${igUsername}`,
                profile_picture_url: igProfilePic,
                status: 'connected',
                token_expires_at: new Date(Date.now() + tokenExpiresIn * 1000).toISOString(),
                updated_at: new Date().toISOString(),
              },
              { onConflict: 'platform,platform_account_id' }
            )
            .select()
            .single();

          if (savedAccount && !dbError) {
            await supabase.from('social_account_tokens').upsert(
              {
                account_id: savedAccount.id,
                encrypted_access_token: encryptedToken,
                token_type: 'bearer',
                updated_at: new Date().toISOString(),
              },
              { onConflict: 'account_id' }
            );
          }
        } catch (dbErr) {
          console.warn('Database save warning (running in sandbox mode):', dbErr);
        }
      }

      // Set HTTP cookie so the dashboard immediately reflects connected state
      const response = NextResponse.redirect(
        `${baseUrl}/dashboard/accounts?connected=instagram&account_name=${encodeURIComponent(
          igName || igUsername
        )}&account_handle=${encodeURIComponent('@' + igUsername)}&avatar=${encodeURIComponent(
          igProfilePic
        )}&account_id=${encodeURIComponent(igAccountId)}&followers=${igFollowers}`
      );

      response.cookies.set(
        'trendpost_connected_account',
        JSON.stringify({
          platform: 'instagram',
          account_name: igName || igUsername,
          account_handle: `@${igUsername}`,
          profile_picture_url: igProfilePic,
          platform_account_id: igAccountId,
          followers_count: igFollowers,
          status: 'connected',
        }),
        { path: '/', maxAge: 120 }
      );

      return response;
    }

    // -------------------------------------------------------------
    // FACEBOOK / META PAGES OAUTH FLOW
    // -------------------------------------------------------------
    if (platform === 'meta' || platform === 'facebook') {
      const appId = process.env.META_APP_ID || process.env.META_CLIENT_ID;
      const appSecret = process.env.META_APP_SECRET || process.env.META_CLIENT_SECRET;
      const redirectUri =
        process.env.META_REDIRECT_URI || `${baseUrl}/api/auth/callback/meta`;

      if (!appId || !appSecret) {
        return NextResponse.redirect(
          `${baseUrl}/dashboard/accounts?error=missing_meta_credentials&message=${encodeURIComponent(
            'META_APP_ID or META_APP_SECRET is not configured in .env.local.'
          )}`
        );
      }

      // Step A: Exchange authorization code for short-lived user access token
      const tokenUrl = new URL('https://graph.facebook.com/v21.0/oauth/access_token');
      tokenUrl.searchParams.set('client_id', appId);
      tokenUrl.searchParams.set('redirect_uri', redirectUri);
      tokenUrl.searchParams.set('client_secret', appSecret);
      tokenUrl.searchParams.set('code', code);

      const tokenRes = await fetch(tokenUrl.toString(), { method: 'GET' });
      const tokenData = await tokenRes.json();

      if (!tokenRes.ok || !tokenData.access_token) {
        console.error('Meta OAuth Token Exchange Failed:', tokenData);
        const errMsg =
          tokenData?.error?.message ||
          tokenData?.error_description ||
          'Failed to exchange authorization code for access token.';
        return NextResponse.redirect(
          `${baseUrl}/dashboard/accounts?error=token_exchange_failed&message=${encodeURIComponent(errMsg)}`
        );
      }

      const shortLivedToken = tokenData.access_token;

      // Step B: Exchange short-lived token for long-lived access token (60-day token)
      let longLivedToken = shortLivedToken;
      let tokenExpiresIn = tokenData.expires_in || 5184000; // ~60 days default

      try {
        const longTokenUrl = new URL('https://graph.facebook.com/v21.0/oauth/access_token');
        longTokenUrl.searchParams.set('grant_type', 'fb_exchange_token');
        longTokenUrl.searchParams.set('client_id', appId);
        longTokenUrl.searchParams.set('client_secret', appSecret);
        longTokenUrl.searchParams.set('fb_exchange_token', shortLivedToken);

        const longTokenRes = await fetch(longTokenUrl.toString(), { method: 'GET' });
        const longTokenData = await longTokenRes.json();

        if (longTokenRes.ok && longTokenData.access_token) {
          longLivedToken = longTokenData.access_token;
          tokenExpiresIn = longTokenData.expires_in || tokenExpiresIn;
        }
      } catch (e) {
        console.warn('Long-lived token exchange warning, continuing with short-lived token:', e);
      }

      // Step C: Retrieve Facebook Pages and linked Instagram Professional Account
      const pagesUrl = new URL('https://graph.facebook.com/v21.0/me/accounts');
      pagesUrl.searchParams.set(
        'fields',
        'id,name,access_token,instagram_business_account{id,username,name,profile_picture_url,followers_count,follows_count,media_count}'
      );
      pagesUrl.searchParams.set('access_token', longLivedToken);

      const pagesRes = await fetch(pagesUrl.toString(), { method: 'GET' });
      const pagesData = await pagesRes.json();

      let igAccountId = '';
      let igUsername = '';
      let igName = '';
      let igProfilePic = '';
      let pageAccessToken = '';
      let igFollowers = 0;

      if (pagesData?.data && Array.isArray(pagesData.data) && pagesData.data.length > 0) {
        for (const page of pagesData.data) {
          if (page.instagram_business_account) {
            const ig = page.instagram_business_account;
            igAccountId = ig.id;
            igUsername = ig.username;
            igName = ig.name || ig.username;
            igProfilePic = ig.profile_picture_url || '';
            igFollowers = ig.followers_count || 0;
            pageAccessToken = page.access_token;
            break;
          }
        }
      }

      // Fallback: Check Instagram Login for Business directly (/me)
      if (!igAccountId) {
        try {
          const igMeUrl = new URL('https://graph.instagram.com/v21.0/me');
          igMeUrl.searchParams.set('fields', 'user_id,username,name,account_type,profile_picture_url');
          igMeUrl.searchParams.set('access_token', longLivedToken);

          const igMeRes = await fetch(igMeUrl.toString());
          const igMeData = await igMeRes.json();

          if (igMeData?.username) {
            igAccountId = igMeData.user_id || igMeData.id;
            igUsername = igMeData.username;
            igName = igMeData.name || igMeData.username;
            igProfilePic = igMeData.profile_picture_url || '';
          }
        } catch (e) {
          console.warn('Direct Instagram Graph fallback check failed:', e);
        }
      }

      // If still no Instagram Business Account was located, fetch Facebook user profile for helpful feedback
      if (!igAccountId) {
        let fbUserName = 'User';
        try {
          const userMeRes = await fetch(
            `https://graph.facebook.com/v21.0/me?fields=name&access_token=${longLivedToken}`
          );
          const userMeData = await userMeRes.json();
          if (userMeData?.name) fbUserName = userMeData.name;
        } catch (e) {}

        const notice = `Logged in as ${fbUserName}, but no linked Instagram Business or Creator account was found. Please ensure your Instagram profile is switched to a Professional account and connected to a Facebook Page in Meta Accounts Center.`;
        return NextResponse.redirect(
          `${baseUrl}/dashboard/accounts?error=no_instagram_business_account&message=${encodeURIComponent(notice)}`
        );
      }

      // Step D: Securely encrypt the token using AES-256-GCM
      // Prefer pageAccessToken as it does not expire so long as page admin permissions remain
      const tokenToEncrypt = pageAccessToken || longLivedToken;
      const encryptedToken = encryptToken(tokenToEncrypt);

      // Step E: Persist in Supabase PostgreSQL (if configured)
      const supabase = getSupabaseServerClient();
      if (supabase) {
        try {
          const { data: savedAccount, error: dbError } = await supabase
            .from('social_accounts')
            .upsert(
              {
                platform: 'instagram',
                platform_account_id: igAccountId,
                account_name: igName,
                account_handle: `@${igUsername}`,
                profile_picture_url: igProfilePic,
                status: 'connected',
                token_expires_at: new Date(Date.now() + tokenExpiresIn * 1000).toISOString(),
                updated_at: new Date().toISOString(),
              },
              { onConflict: 'platform,platform_account_id' }
            )
            .select()
            .single();

          if (savedAccount && !dbError) {
            await supabase.from('social_account_tokens').upsert(
              {
                account_id: savedAccount.id,
                encrypted_access_token: encryptedToken,
                token_type: 'bearer',
                updated_at: new Date().toISOString(),
              },
              { onConflict: 'account_id' }
            );
          }
        } catch (dbErr) {
          console.warn('Database save warning (running in sandbox mode):', dbErr);
        }
      }

      // Step F: Set HTTP-readable cookie so the dashboard immediately updates local state
      const response = NextResponse.redirect(
        `${baseUrl}/dashboard/accounts?connected=instagram&account_name=${encodeURIComponent(
          igName
        )}&account_handle=${encodeURIComponent('@' + igUsername)}&avatar=${encodeURIComponent(
          igProfilePic
        )}&account_id=${encodeURIComponent(igAccountId)}&followers=${igFollowers}`
      );

      response.cookies.set(
        'trendpost_connected_account',
        JSON.stringify({
          platform: 'instagram',
          account_name: igName,
          account_handle: `@${igUsername}`,
          profile_picture_url: igProfilePic,
          platform_account_id: igAccountId,
          followers_count: igFollowers,
          status: 'connected',
        }),
        { path: '/', maxAge: 120 }
      );

      return response;
    }

    // -------------------------------------------------------------
    // GOOGLE / YOUTUBE OAUTH 2.0 FLOW
    // -------------------------------------------------------------
    if (platform === 'google' || platform === 'youtube') {
      const isYouTube = platform === 'youtube';
      const clientId = isYouTube
        ? (process.env.YOUTUBE_CLIENT_ID || process.env.GOOGLE_CLIENT_ID)
        : (process.env.GOOGLE_CLIENT_ID || process.env.YOUTUBE_CLIENT_ID);
      const clientSecret = isYouTube
        ? (process.env.YOUTUBE_CLIENT_SECRET || process.env.GOOGLE_CLIENT_SECRET)
        : (process.env.GOOGLE_CLIENT_SECRET || process.env.YOUTUBE_CLIENT_SECRET);

      // Exact platform-specific redirect URI matching the authorization request (never share Google redirect URI with YouTube callback)
      const rawRedirect = isYouTube
        ? (process.env.YOUTUBE_REDIRECT_URI || `${baseUrl}/api/auth/callback/youtube`)
        : (process.env.GOOGLE_REDIRECT_URI || `${baseUrl}/api/auth/callback/google`);
      const redirectUri = rawRedirect.trim().replace(/\/+$/, '');

      if (!clientId || !clientSecret) {
        return NextResponse.redirect(
          `${baseUrl}/dashboard/accounts?error=missing_google_credentials&message=${encodeURIComponent(
            'GOOGLE_CLIENT_ID or GOOGLE_CLIENT_SECRET is not configured in environment variables.'
          )}`
        );
      }

      // Step A: Exchange authorization code for Google access token & refresh token
      const tokenParams = new URLSearchParams();
      tokenParams.append('code', code);
      tokenParams.append('client_id', clientId);
      tokenParams.append('client_secret', clientSecret);
      tokenParams.append('redirect_uri', redirectUri);
      tokenParams.append('grant_type', 'authorization_code');

      const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: tokenParams.toString(),
      });
      const tokenData = await tokenRes.json();

      if (!tokenRes.ok || !tokenData.access_token) {
        console.error('Google OAuth Token Exchange Failed:', tokenData);
        const errMsg =
          tokenData?.error_description ||
          tokenData?.error ||
          'Failed to exchange authorization code with Google.';
        return NextResponse.redirect(
          `${baseUrl}/dashboard/accounts?error=token_exchange_failed&message=${encodeURIComponent(errMsg)}`
        );
      }

      const accessToken = tokenData.access_token;
      const refreshToken = tokenData.refresh_token || '';
      const tokenExpiresIn = tokenData.expires_in || 3600;

      let channelId = '';
      let channelTitle = '';
      let channelHandle = '';
      let channelAvatar = '';
      let subscriberCount = 0;

      // Step B: Fetch YouTube Channel Profile via YouTube Data API v3
      try {
        const ytRes = await fetch(
          'https://www.googleapis.com/youtube/v3/channels?part=snippet,statistics&mine=true',
          {
            headers: {
              Authorization: `Bearer ${accessToken}`,
              Accept: 'application/json',
            },
          }
        );
        const ytData = await ytRes.json();

        if (ytRes.ok && ytData?.items && ytData.items.length > 0) {
          const item = ytData.items[0];
          channelId = item.id;
          channelTitle = item.snippet?.title || 'YouTube Channel';
          channelHandle = item.snippet?.customUrl || `@${channelTitle.replace(/\s+/g, '').toLowerCase()}`;
          channelAvatar =
            item.snippet?.thumbnails?.medium?.url ||
            item.snippet?.thumbnails?.default?.url ||
            '';
          subscriberCount = parseInt(item.statistics?.subscriberCount || '0', 10);
        }
      } catch (ytErr) {
        console.warn('YouTube channel lookup warning:', ytErr);
      }

      // Step C: Fallback to Google User Profile if no YouTube Channel is found
      if (!channelId) {
        try {
          const userRes = await fetch('https://www.googleapis.com/oauth2/v2/userinfo', {
            headers: {
              Authorization: `Bearer ${accessToken}`,
              Accept: 'application/json',
            },
          });
          const userData = await userRes.json();

          if (userRes.ok && userData?.id) {
            channelId = userData.id;
            channelTitle = userData.name || userData.email || 'Google User';
            channelHandle = userData.email ? `@${userData.email.split('@')[0]}` : '@youtube';
            channelAvatar = userData.picture || '';
          }
        } catch (userErr) {
          console.warn('Google userinfo fallback failed:', userErr);
        }
      }

      if (!channelId) {
        return NextResponse.redirect(
          `${baseUrl}/dashboard/accounts?error=no_youtube_channel&message=${encodeURIComponent(
            'Authorized with Google, but could not retrieve your YouTube channel details. Ensure YouTube Data API v3 is enabled in Google Cloud Console.'
          )}`
        );
      }

      // Step D: Securely encrypt the tokens at rest using AES-256-GCM
      const encryptedAccessToken = encryptToken(accessToken);
      const encryptedRefreshToken = refreshToken ? encryptToken(refreshToken) : '';

      // Step E: Persist to Supabase if configured
      const supabase = getSupabaseServerClient();
      if (supabase) {
        try {
          const { data: savedAccount, error: dbError } = await supabase
            .from('social_accounts')
            .upsert(
              {
                platform: 'youtube',
                platform_account_id: channelId,
                account_name: channelTitle,
                account_handle: channelHandle.startsWith('@') ? channelHandle : `@${channelHandle}`,
                profile_picture_url: channelAvatar,
                status: 'connected',
                token_expires_at: new Date(Date.now() + tokenExpiresIn * 1000).toISOString(),
                updated_at: new Date().toISOString(),
              },
              { onConflict: 'platform,platform_account_id' }
            )
            .select()
            .single();

          if (savedAccount && !dbError) {
            await supabase.from('social_account_tokens').upsert(
              {
                account_id: savedAccount.id,
                encrypted_access_token: encryptedAccessToken,
                encrypted_refresh_token: encryptedRefreshToken || undefined,
                token_type: 'bearer',
                updated_at: new Date().toISOString(),
              },
              { onConflict: 'account_id' }
            );
          }
        } catch (dbErr) {
          console.warn('Database save warning (sandbox mode):', dbErr);
        }
      }

      // Step F: Set HTTP cookie for immediate UI reactivity
      const formattedHandle = channelHandle.startsWith('@') ? channelHandle : `@${channelHandle}`;
      const response = NextResponse.redirect(
        `${baseUrl}/dashboard/accounts?connected=youtube&account_name=${encodeURIComponent(
          channelTitle
        )}&account_handle=${encodeURIComponent(formattedHandle)}&avatar=${encodeURIComponent(
          channelAvatar
        )}&account_id=${encodeURIComponent(channelId)}&followers=${subscriberCount}`
      );

      response.cookies.set(
        'trendpost_connected_account',
        JSON.stringify({
          platform: 'youtube',
          account_name: channelTitle,
          account_handle: formattedHandle,
          profile_picture_url: channelAvatar,
          platform_account_id: channelId,
          followers_count: subscriberCount,
          status: 'connected',
        }),
        { path: '/', maxAge: 120 }
      );

      return response;
    }

    // -------------------------------------------------------------
    // GENERIC FALLBACK FOR OTHER PLATFORMS
    // -------------------------------------------------------------
    return NextResponse.redirect(`${baseUrl}/dashboard/accounts?error=unsupported_platform`);
  } catch (err: unknown) {
    console.error(`OAuth callback error for ${platform}:`, err);
    const msg = err instanceof Error ? err.message : 'token_exchange_failed';
    return NextResponse.redirect(
      `${baseUrl}/dashboard/accounts?error=token_exchange_failed&message=${encodeURIComponent(msg)}`
    );
  }
}
