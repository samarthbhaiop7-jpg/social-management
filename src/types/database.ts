export type SocialPlatform =
  | 'instagram'
  | 'facebook'
  | 'youtube'
  | 'tiktok'
  | 'linkedin'
  | 'twitter'
  | 'pinterest';

export type AccountStatus =
  | 'connected'
  | 'needs_reconnection'
  | 'expired'
  | 'disconnected';

export type PostStatus =
  | 'draft'
  | 'in_review'
  | 'approved'
  | 'scheduled'
  | 'publishing'
  | 'published'
  | 'partially_published'
  | 'failed';

export type PublishingJobStatus =
  | 'draft'
  | 'scheduled'
  | 'queued'
  | 'uploading'
  | 'processing'
  | 'published'
  | 'failed'
  | 'needs_reconnection';

export type WorkspaceRole = 'owner' | 'admin' | 'editor' | 'viewer';

export type SubscriptionTier = 'free' | 'pro' | 'agency' | 'enterprise';

export interface Profile {
  id: string;
  email: string;
  full_name: string | null;
  avatar_url: string | null;
  preferred_timezone: string;
  preferred_language: string;
  onboarding_completed: boolean;
  creator_type?: string | null;
  current_workflows?: string[] | null;
  account_count?: string | null;
  target_platforms?: string[] | null;
  created_at: string;
  updated_at: string;
}

export interface Workspace {
  id: string;
  name: string;
  slug: string;
  owner_id: string;
  niche: string;
  target_country: string;
  target_audience: string | null;
  logo_url: string | null;
  created_at: string;
  updated_at: string;
}

export interface WorkspaceMember {
  id: string;
  workspace_id: string;
  user_id: string;
  role: WorkspaceRole;
  invited_email?: string | null;
  joined_at: string;
  created_at: string;
  profile?: Profile;
}

export interface SocialAccount {
  id: string;
  workspace_id: string;
  platform: SocialPlatform;
  platform_account_id: string;
  account_name: string;
  account_handle: string | null;
  profile_picture_url: string | null;
  account_type: string;
  status: AccountStatus;
  permissions: string[];
  rate_limit_info: Record<string, unknown>;
  last_published_at: string | null;
  last_error_message: string | null;
  created_at: string;
  updated_at: string;
}

export interface BrandKit {
  id: string;
  workspace_id: string;
  brand_name: string;
  logo_url: string | null;
  color_palette: string[];
  primary_font: string;
  brand_voice: string;
  target_audience: string;
  default_hashtags: string[];
  call_to_action: string;
  content_guidelines: string | null;
  created_at: string;
  updated_at: string;
}

export interface MediaAsset {
  id: string;
  workspace_id: string;
  uploader_id: string | null;
  file_name: string;
  file_path: string;
  file_url: string;
  thumbnail_url: string | null;
  media_type: string; // 'image/jpeg', 'video/mp4', etc.
  file_size_bytes: number;
  width?: number | null;
  height?: number | null;
  duration_seconds?: number | null;
  folder_name: string;
  tags: string[];
  usage_count: number;
  created_at: string;
  updated_at: string;
}

export interface Post {
  id: string;
  workspace_id: string;
  author_id: string | null;
  title: string | null;
  content: string;
  caption: string | null;
  hashtags: string[];
  media_ids: string[];
  cover_image_url: string | null;
  status: PostStatus;
  scheduled_at: string | null;
  published_at: string | null;
  target_platforms: SocialPlatform[];
  is_approved: boolean;
  approved_by: string | null;
  created_at: string;
  updated_at: string;
  media?: MediaAsset[];
  variants?: PostVariant[];
  jobs?: PublishingJob[];
}

export interface PostVariant {
  id: string;
  post_id: string;
  platform: SocialPlatform;
  custom_caption: string | null;
  custom_title: string | null;
  custom_media_ids?: string[] | null;
  custom_cover_image_url?: string | null;
  platform_metadata: Record<string, unknown>;
  created_at: string;
  updated_at: string;
}

export interface PublishingJob {
  id: string;
  post_id: string;
  workspace_id: string;
  social_account_id: string;
  platform: SocialPlatform;
  status: PublishingJobStatus;
  idempotency_key: string;
  scheduled_for: string | null;
  started_at: string | null;
  completed_at: string | null;
  provider_post_id: string | null;
  provider_post_url: string | null;
  error_message: string | null;
  error_details: Record<string, unknown>;
  retry_count: number;
  max_retries: number;
  next_retry_at: string | null;
  created_at: string;
  updated_at: string;
  account?: SocialAccount;
  post?: Post;
}

export interface TrendTopic {
  id: string;
  topic_name: string;
  niche: string;
  country_code: string;
  search_volume_approx: string;
  trend_direction: 'rising' | 'breakout' | 'steady' | 'peaking';
  growth_percentage: number;
  related_queries: string[];
  content_angles: string[];
  source: string;
  freshness_timestamp: string;
  created_at: string;
}

export interface AIGeneration {
  id: string;
  workspace_id: string;
  user_id: string | null;
  generation_type: string;
  prompt: string;
  system_instructions?: string | null;
  model_provider: string;
  model_name: string;
  result_content: Record<string, unknown>;
  token_usage: Record<string, unknown>;
  created_at: string;
}

export interface AnalyticsSnapshot {
  id: string;
  workspace_id: string;
  social_account_id?: string | null;
  publishing_job_id?: string | null;
  platform: SocialPlatform;
  snapshot_date: string;
  impressions: number;
  views: number;
  likes: number;
  comments: number;
  shares: number;
  saves: number;
  engagement_rate: number;
  follower_count?: number | null;
  metrics_raw: Record<string, unknown>;
  created_at: string;
}

export interface Subscription {
  id: string;
  workspace_id: string;
  tier: SubscriptionTier;
  status: string;
  stripe_customer_id?: string | null;
  stripe_subscription_id?: string | null;
  current_period_start: string;
  current_period_end: string;
  max_connected_accounts: number;
  max_monthly_posts: number;
  max_ai_generations: number;
  allow_video_generation: boolean;
  allow_team_members: boolean;
  created_at: string;
  updated_at: string;
}

export interface UsageRecord {
  id: string;
  workspace_id: string;
  period_month: string;
  posts_published_count: number;
  ai_generations_count: number;
  storage_bytes_used: number;
  created_at: string;
  updated_at: string;
}

export interface AuditLog {
  id: string;
  workspace_id: string;
  user_id: string | null;
  action: string;
  entity_type: string;
  entity_id?: string | null;
  metadata: Record<string, unknown>;
  ip_address?: string | null;
  user_agent?: string | null;
  created_at: string;
}
