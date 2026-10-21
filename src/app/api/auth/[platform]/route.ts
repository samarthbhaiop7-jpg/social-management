import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ platform: string }> }
) {
  const { platform } = await context.params;
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
  const state = crypto.randomBytes(16).toString('hex');

  // Map platform to official OAuth authorization URLs
  let authUrl = '';

  switch (platform) {
    case 'instagram':
    case 'facebook': {
      const clientId = process.env.META_CLIENT_ID;
      if (!clientId) {
        return NextResponse.redirect(`${baseUrl}/dashboard/accounts?error=missing_meta_credentials`);
      }
      const redirectUri = encodeURIComponent(`${baseUrl}/api/auth/callback/meta`);
      const scopes = encodeURIComponent(
        'instagram_basic,instagram_content_publish,instagram_manage_insights,pages_show_list,pages_read_engagement,pages_manage_posts'
      );
      authUrl = `https://www.facebook.com/v21.0/dialog/oauth?client_id=${clientId}&redirect_uri=${redirectUri}&state=${state}&scope=${scopes}`;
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
      break;
    }

    case 'youtube': {
      const clientId = process.env.GOOGLE_CLIENT_ID;
      if (!clientId) {
        return NextResponse.redirect(`${baseUrl}/dashboard/accounts?error=missing_google_credentials`);
      }
      const redirectUri = encodeURIComponent(`${baseUrl}/api/auth/callback/google`);
      const scopes = encodeURIComponent(
        'https://www.googleapis.com/auth/youtube.upload https://www.googleapis.com/auth/youtube.readonly'
      );
      authUrl = `https://accounts.google.com/o/oauth2/v2/auth?response_type=code&client_id=${clientId}&redirect_uri=${redirectUri}&scope=${scopes}&state=${state}&access_type=offline&prompt=consent`;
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
      break;
    }

    default:
      return NextResponse.redirect(`${baseUrl}/dashboard/accounts?error=unsupported_platform`);
  }

  return NextResponse.redirect(authUrl);
}
