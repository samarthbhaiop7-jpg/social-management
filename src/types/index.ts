export * from './database';

export interface UserSession {
  user: {
    id: string;
    email: string;
    full_name?: string | null;
    avatar_url?: string | null;
  } | null;
  workspace: {
    id: string;
    name: string;
    slug: string;
    role: string;
  } | null;
}
