import React from 'react';

interface IconProps extends React.SVGProps<SVGSVGElement> {
  className?: string;
  size?: number;
}

export function InstagramIcon({ className = 'w-4 h-4', size, ...props }: IconProps) {
  return (
    <svg
      width={size || 16}
      height={size || 16}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function TwitterIcon({ className = 'w-4 h-4', size, ...props }: IconProps) {
  return (
    <svg
      width={size || 16}
      height={size || 16}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      {...props}
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export function LinkedInIcon({ className = 'w-4 h-4', size, ...props }: IconProps) {
  return (
    <svg
      width={size || 16}
      height={size || 16}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export function YouTubeIcon({ className = 'w-4 h-4', size, ...props }: IconProps) {
  return (
    <svg
      width={size || 16}
      height={size || 16}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      {...props}
    >
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

export function TikTokIcon({ className = 'w-4 h-4', size, ...props }: IconProps) {
  return (
    <svg
      width={size || 16}
      height={size || 16}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      {...props}
    >
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.29 0 .58.04.85.12V9.4a6.33 6.33 0 0 0-1-.08A6.34 6.34 0 0 0 3 15.66a6.34 6.34 0 0 0 10.82 4.47 6.27 6.27 0 0 0 1.94-4.52V8.92a8.28 8.28 0 0 0 4.83 1.54V7a4.84 4.84 0 0 1-1-.31z" />
    </svg>
  );
}

export function FacebookIcon({ className = 'w-4 h-4', size, ...props }: IconProps) {
  return (
    <svg
      width={size || 16}
      height={size || 16}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

export function PinterestIcon({ className = 'w-4 h-4', size, ...props }: IconProps) {
  return (
    <svg
      width={size || 16}
      height={size || 16}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      {...props}
    >
      <path d="M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 0 1 .083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z" />
    </svg>
  );
}

export function ThreadsIcon({ className = 'w-4 h-4', size, ...props }: IconProps) {
  return (
    <svg
      width={size || 16}
      height={size || 16}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      {...props}
    >
      <path d="M12.186 24C5.586 24 0 18.641 0 12.046 0 5.451 5.586.091 12.186.091c6.539 0 11.968 5.187 12.064 11.725h-3.415c-.092-4.674-3.87-8.384-8.649-8.384-4.814 0-8.73 3.916-8.73 8.614 0 4.697 3.916 8.613 8.73 8.613 3.513 0 6.643-2.122 7.973-5.309-1.233-.564-2.529-.98-3.901-1.246-.94 2.213-3.134 3.737-5.698 3.737-3.327 0-6.024-2.697-6.024-6.024 0-3.327 2.697-6.024 6.024-6.024 3.037 0 5.568 2.25 5.962 5.212h-5.962v2.857h9.096c.21 4.743-1.488 9.387-4.757 12.28-2.222 1.964-5.076 2.973-7.857 2.973z" />
    </svg>
  );
}

export function BlueskyIcon({ className = 'w-4 h-4', size, ...props }: IconProps) {
  return (
    <svg
      width={size || 16}
      height={size || 16}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      {...props}
    >
      <path d="M12 10.8c-1.087-2.114-4.046-6.053-6.798-7.995C2.566 1.01.8 1.881.8 4.674c0 1.258.625 7.026.96 8.197.886 3.102 3.868 4.293 6.54 3.784-4.032 1.341-5.116 3.736-2.88 6.053 3.064 3.176 5.864-.813 6.58-2.608.716 1.795 3.516 5.784 6.58 2.608 2.236-2.317 1.152-4.712-2.88-6.053 2.672.509 5.654-.682 6.54-3.784.335-1.171.96-6.939.96-8.197 0-2.793-1.766-3.664-4.402-1.869-2.752 1.942-5.711 5.881-6.798 7.995z" />
    </svg>
  );
}

export function MastodonIcon({ className = 'w-4 h-4', size, ...props }: IconProps) {
  return (
    <svg
      width={size || 16}
      height={size || 16}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      {...props}
    >
      <path d="M23.268 5.313c-.35-2.578-2.617-4.61-5.304-5.004C17.91.309 14.862.003 12.03.003h-.06c-2.832 0-5.88.306-5.934.306-2.687.394-4.954 2.426-5.304 5.004-.37 2.74-.38 5.77-.38 8.01 0 2.658.07 5.31.39 7.95.34 2.82 2.78 4.28 5.37 4.67 1.96.3 3.96.37 5.92.3 2.51-.09 5.01-.58 5.01-.58l-.07-1.87s-2.14.65-4.52.61c-2.39-.04-4.93-.19-5.31-3.08-.03-.23-.05-.48-.05-.73 1.83.47 3.73.71 5.65.71 2.52 0 4.97-.4 7.37-1.19 1.76-.58 3.32-2.07 3.51-4.22.42-4.54.43-9.28.43-10.87zm-4.32 8.78h-2.52V8.58c0-1.8-.75-2.71-2.25-2.71-1.65 0-2.48 1.07-2.48 3.19v4.58H9.21V9.06c0-2.12-.83-3.19-2.48-3.19-1.5 0-2.25.91-2.25 2.71v5.51H1.96V8.42c0-1.8.46-3.23 1.38-4.28.94-1.05 2.18-1.58 3.71-1.58 1.78 0 3.11.68 3.97 2.05l.98 1.65.98-1.65c.86-1.37 2.19-2.05 3.97-2.05 1.53 0 2.77.53 3.71 1.58.92 1.05 1.38 2.48 1.38 4.28v5.67z" />
    </svg>
  );
}

export function SnapchatIcon({ className = 'w-4 h-4', size, ...props }: IconProps) {
  return (
    <svg
      width={size || 16}
      height={size || 16}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      {...props}
    >
      <path d="M12.003 2c-3.79 0-6.42 2.82-6.42 6.09 0 .89.24 2.12.72 3.14-.64.22-1.42.59-1.8 1.15-.36.54-.26 1.19.26 1.51.52.32 1.25.29 1.93.18-.08.64-.13 1.23-.13 1.75 0 .28.16.53.42.63.78.3 1.83.47 2.92.51-.23.47-.48.91-.76 1.33-.24.36-.08.85.31 1.01.55.23 1.27.38 2.55.38 1.27 0 2-.15 2.55-.38.39-.16.55-.65.31-1.01-.28-.42-.53-.86-.76-1.33 1.09-.04 2.14-.21 2.92-.51.26-.1.42-.35.42-.63 0-.52-.05-1.11-.13-1.75.68.11 1.41.14 1.93-.18.52-.32.62-.97.26-1.51-.38-.56-1.16-.93-1.8-1.15.48-1.02.72-2.25.72-3.14 0-3.27-2.63-6.09-6.42-6.09z" />
    </svg>
  );
}
