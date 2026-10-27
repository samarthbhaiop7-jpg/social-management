import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';
import { resolveBaseUrl } from '@/lib/utils';

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ platform: string }> }
) {
  const { platform } = await context.params;
  const baseUrl = resolveBaseUrl(request);
  const state = crypto.randomBytes(16).toString('hex');

  // Map platform to official OAuth authorization URLs
  let authUrl = '';
  let cookieStateName = '';

  switch (platform) {
    case 'instagram': {
      // 1. Official Instagram API Login (Instagram Login for Business)
      const clientId =
        process.env.INSTAGRAM_APP_ID ||
        process.env.META_APP_ID ||
        process.env.META_CLIENT_ID;

      if (!clientId) {
        return NextResponse.redirect(
          `${baseUrl}/dashboard/accounts?error=missing_instagram_credentials&message=${encodeURIComponent(
            'INSTAGRAM_APP_ID is not configured in .env.local'
          )}`
        );
      }

      // Canonical HTTPS Redirect URI (strictly trimmed, no trailing slash)
      const rawRedirect =
        process.env.INSTAGRAM_REDIRECT_URI || `${baseUrl}/api/auth/callback/instagram`;
      const redirectUri = rawRedirect.trim().replace(/\/+$/, '');

      // Official Instagram API permissions for Business & Creator publishing/insights
      const scopes = [
        'instagram_business_basic',
        'instagram_business_content_publish',
        'instagram_business_manage_messages',
        'instagram_business_manage_comments',
      ].join(',');

      // Official Instagram OAuth authorization dialog
      authUrl = `https://www.instagram.com/oauth/authorize?enable_fb_login=0&force_authentication=1&client_id=${clientId}&redirect_uri=${encodeURIComponent(
        redirectUri
      )}&response_type=code&scope=${encodeURIComponent(scopes)}&state=${state}`;
      cookieStateName = 'oauth_state_instagram';
      break;
    }

    case 'facebook':
    case 'meta': {
      const clientId = process.env.META_APP_ID || process.env.META_CLIENT_ID;
      if (!clientId) {
        return NextResponse.redirect(
          `${baseUrl}/dashboard/accounts?error=missing_meta_credentials&message=${encodeURIComponent(
            'META_APP_ID is not configured in .env.local'
          )}`
        );
      }

      const redirectUri =
        process.env.META_REDIRECT_URI || `${baseUrl}/api/auth/callback/meta`;

      // Official Meta Graph API Permissions for Facebook Pages
      const scopes = [
        'instagram_basic',
        'instagram_content_publish',
        'instagram_manage_insights',
        'pages_show_list',
        'pages_read_engagement',
        'public_profile',
      ].join(',');

      authUrl = `https://www.facebook.com/v21.0/dialog/oauth?client_id=${clientId}&redirect_uri=${encodeURIComponent(
        redirectUri
      )}&state=${state}&scope=${encodeURIComponent(scopes)}&response_type=code`;
      cookieStateName = 'oauth_state_meta';
      break;
    }

    case 'twitter': {
      const clientId = process.env.TWITTER_CLIENT_ID;
      if (!clientId) {
        return NextResponse.redirect(`${baseUrl}/dashboard/accounts?error=missing_twitter_credentials`);
      }
      const redirectUri = encodeURIComponent(`${baseUrl}/api/auth/callback/twitter`);
      const scopes = encodeURIComponent('tweet.read tweet.write users.read offline.access');
      const codeChallenge = crypto.randomBytes(32).toString('base64url');
      authUrl = `https://twitter.com/i/oauth2/authorize?response_type=code&client_id=${clientId}&redirect_uri=${redirectUri}&scope=${scopes}&state=${state}&code_challenge=${codeChallenge}&code_challenge_method=S256`;
      cookieStateName = 'oauth_state_twitter';
      break;
    }

    case 'google':
    case 'youtube': {
      const isYouTube = platform === 'youtube';
      const clientId = isYouTube
        ? (process.env.YOUTUBE_CLIENT_ID || process.env.GOOGLE_CLIENT_ID)
        : (process.env.GOOGLE_CLIENT_ID || process.env.YOUTUBE_CLIENT_ID);

      if (!clientId) {
        return NextResponse.redirect(
          `${baseUrl}/dashboard/accounts?error=missing_google_credentials&message=${encodeURIComponent(
            'GOOGLE_CLIENT_ID is not configured. Please add GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET to your environment variables.'
          )}`
        );
      }

      // Exact platform-specific redirect URI (never share Google redirect URI with YouTube callback)
      const rawRedirect = isYouTube
        ? (process.env.YOUTUBE_REDIRECT_URI || `${baseUrl}/api/auth/callback/youtube`)
        : (process.env.GOOGLE_REDIRECT_URI || `${baseUrl}/api/auth/callback/google`);
      const redirectUri = rawRedirect.trim().replace(/\/+$/, '');

      // Scopes: YouTube upload, channel inspection, and Google User profile
      const scopes = [
        'https://www.googleapis.com/auth/youtube.upload',
        'https://www.googleapis.com/auth/youtube.readonly',
        'https://www.googleapis.com/auth/userinfo.profile',
        'https://www.googleapis.com/auth/userinfo.email',
      ].join(' ');

      authUrl = `https://accounts.google.com/o/oauth2/v2/auth?response_type=code&client_id=${encodeURIComponent(
        clientId
      )}&redirect_uri=${encodeURIComponent(redirectUri)}&scope=${encodeURIComponent(
        scopes
      )}&state=${state}&access_type=offline&prompt=consent&include_granted_scopes=true`;
      cookieStateName = 'oauth_state_google';
      break;
    }

    case 'tiktok': {
      const clientKey = process.env.TIKTOK_CLIENT_KEY;
      if (!clientKey) {
        return NextResponse.redirect(`${baseUrl}/dashboard/accounts?error=missing_tiktok_credentials`);
      }
      const redirectUri = encodeURIComponent(`${baseUrl}/api/auth/callback/tiktok`);
      const scopes = encodeURIComponent('video.upload,video.publish,user.info.basic');
      authUrl = `https://www.tiktok.com/v2/auth/authorize/?client_key=${clientKey}&scope=${scopes}&response_type=code&redirect_uri=${redirectUri}&state=${state}`;
      cookieStateName = 'oauth_state_tiktok';
      break;
    }

    case 'linkedin': {
      const clientId = process.env.LINKEDIN_CLIENT_ID;
      if (!clientId) {
        return NextResponse.redirect(`${baseUrl}/dashboard/accounts?error=missing_linkedin_credentials`);
      }
      const redirectUri = encodeURIComponent(`${baseUrl}/api/auth/callback/linkedin`);
      const scopes = encodeURIComponent('w_member_social r_organization_social w_organization_social');
      authUrl = `https://www.linkedin.com/oauth/v2/authorization?response_type=code&client_id=${clientId}&redirect_uri=${redirectUri}&state=${state}&scope=${scopes}`;
      cookieStateName = 'oauth_state_linkedin';
      break;
    }

    case 'pinterest': {
      const appId = process.env.PINTEREST_APP_ID;
      if (!appId) {
        return NextResponse.redirect(`${baseUrl}/dashboard/accounts?error=missing_pinterest_credentials`);
      }
      const redirectUri = encodeURIComponent(`${baseUrl}/api/auth/callback/pinterest`);
      const scopes = encodeURIComponent('boards:read,pins:read,pins:write');
      authUrl = `https://www.pinterest.com/oauth/?consumer_id=${appId}&redirect_uri=${redirectUri}&response_type=code&scope=${scopes}&state=${state}`;
      cookieStateName = 'oauth_state_pinterest';
      break;
    }

    default:
      return NextResponse.redirect(`${baseUrl}/dashboard/accounts?error=unsupported_platform`);
  }

  const response = NextResponse.redirect(authUrl);
  if (cookieStateName) {
    response.cookies.set(cookieStateName, state, {
      httpOnly: true,
      sameSite: 'lax',
      path: '/',
      maxAge: 600, // 10 minutes
    });
  }

  return response;
}
