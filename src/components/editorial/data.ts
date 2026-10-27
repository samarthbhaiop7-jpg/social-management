import { Discipline, ShowcaseTicket, StatMetric, CaseStudy, NavItem } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Work', href: '#case-studies' },
  { label: 'Disciplines', href: '#disciplines' },
  { label: 'Concepts', href: '#concepts' },
  { label: 'Studio', href: '#studio' },
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Dashboard', href: '/dashboard' },
];

export const DISCIPLINES: Discipline[] = [
  {
    id: 'campaigns',
    number: '01',
    title: 'Multi-Platform Sync',
    count: '05',
    description: 'Autonomous publishing pipelines synchronized across Instagram, Threads, X, and LinkedIn with native formatting.',
    deliverables: ['Instagram Graph OAuth', 'Carousel & Reel Dispatch', 'Auto-Aspect Ratio Fitting'],
    tag: 'CAMPAIGNS',
    imageSrc: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'editorial',
    number: '02',
    title: 'Visual AI Direction',
    count: '03',
    description: 'Generative creative direction tuned for high-aesthetic fashion, luxury brands, and visual creators.',
    deliverables: ['LLM Creative Briefs', 'Prompt Style Consistency', 'High-Res Asset Upscaling'],
    tag: 'EDITORIAL',
    imageSrc: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'art-direction',
    number: '03',
    title: 'Smart Scheduling',
    count: '01',
    description: 'Adaptive queueing algorithms finding peak audience engagement windows without spamming notification channels.',
    deliverables: ['Timezone-Aware Queues', 'Automated First Comments', 'Peak Velocity Triggering'],
    tag: 'ART DIRECTION',
    imageSrc: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'image-making',
    number: '04',
    title: 'Meta OAuth Security',
    count: '01',
    description: 'Hardened official Meta Graph authorization with AES-256-GCM token encryption and strict zero-leak compliance.',
    deliverables: ['Official Meta Graph V20', 'AES-256-GCM At Rest', 'Instant Token Revocation'],
    tag: 'IMAGE-MAKING',
    imageSrc: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=80',
  },
];

export const SHOWCASE_TICKETS: ShowcaseTicket[] = [
  {
    id: 'ticket-1',
    category: 'INSTAGRAM GRAPH',
    title: 'PETAL',
    type: 'OAUTH 2.0 / AES-256',
    year: '2026',
    status: 'ACTIVE',
    imageSrc: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'ticket-2',
    category: 'CAROUSEL ENGINE',
    title: 'MONTE PIETRA',
    type: 'MULTI-ASSET SYNC',
    year: '2026',
    status: 'OPTIMIZED',
    imageSrc: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'ticket-3',
    category: 'TIMEZONE QUEUE',
    title: 'BOW FORM',
    type: 'DYNAMIC DISPATCH',
    year: '2026',
    status: 'ACTIVE',
    imageSrc: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'ticket-4',
    category: 'PROMPT COPILOT',
    title: 'COLD WATER',
    type: 'LLM GENERATION',
    year: '2026',
    status: 'ACTIVE',
    imageSrc: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'ticket-5',
    category: 'AUTO HASHTAGS',
    title: 'DEEP CUT',
    type: 'RELEVANCE RANKING',
    year: '2026',
    status: 'ACTIVE',
    imageSrc: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'ticket-6',
    category: 'MEDIA VAULT',
    title: 'BLUE HOUR',
    type: 'EDGE CDN STORAGE',
    year: '2026',
    status: 'PROTECTED',
    imageSrc: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'ticket-7',
    category: 'ANALYTICS PULSE',
    title: 'RUST',
    type: 'RETENTION METRICS',
    year: '2026',
    status: 'REAL-TIME',
    imageSrc: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'ticket-8',
    category: 'COLLAB WORKSPACE',
    title: 'MOD CLUB',
    type: 'MULTI-TENANT RBAC',
    year: '2026',
    status: 'ENCRYPTED',
    imageSrc: 'https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?auto=format&fit=crop&w=600&q=80',
  },
];

export const STATS_METRICS: StatMetric[] = [
  {
    id: 'stat-1',
    metric: '10M+',
    description: 'Post impressions orchestrated with automated scheduling and visual AI curation.',
  },
  {
    id: 'stat-2',
    metric: '04',
    description: 'Connected architectural disciplines: Sync, AI Direction, Autopilot & Meta Security.',
  },
  {
    id: 'stat-3',
    metric: '01',
    description: 'Unified command studio, taking you from initial concept to live Instagram feed.',
  },
  {
    id: 'stat-4',
    metric: 'AES-256',
    description: 'Military-grade cryptographic encryption at rest for all social account tokens.',
  },
];

export const PRIMARY_CASE_STUDY: CaseStudy = {
  id: 'case-petal',
  number: '01',
  title: 'Petal & Silk',
  discipline: 'CAMPAIGNS',
  year: '2026',
  imageSrc: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=80',
  summary: 'A single crimson visual rhythm sets the tone. Light, texture and character give the campaign its aesthetic power across 14 synchronized drops.',
  tags: ['CAMPAIGNS', 'INSTAGRAM', '2026', 'AI DIRECTION'],
};
