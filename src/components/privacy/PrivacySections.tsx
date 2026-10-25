import React from 'react';
import { ShieldCheck, Lock, Database, Globe, Share2, EyeOff, FileText, CheckCircle2 } from 'lucide-react';

export function PrivacySections() {
  return (
    <div className="space-y-10 text-sm leading-relaxed text-[#183D32]/85">
      {/* Section 1 */}
      <section id="collection" className="scroll-mt-24">
        <div className="flex items-center gap-2 mb-3">
          <Database className="w-4 h-4 text-[#2E7D5B]" />
          <h2 className="text-lg font-bold text-[#183D32]">1. Information We Collect</h2>
        </div>
        <p className="mb-3">
          TrendPost AI collects only the necessary information to provide social media publishing, content scheduling, and performance analytics services:
        </p>
        <ul className="space-y-2.5 pl-4 list-disc marker:text-[#2E7D5B]">
          <li>
            <strong className="text-[#183D32]">User Account Information:</strong> Your name, email address, password hash, and workspace preferences provided during registration.
          </li>
          <li>
            <strong className="text-[#183D32]">Connected Social Profile Identifiers:</strong> When you connect an Instagram, Facebook, X (Twitter), YouTube, LinkedIn, or TikTok account, we receive basic public profile information (such as your account ID, handle, profile picture URL, and follower count) authorized through the platform&apos;s official OAuth consent screen.
          </li>
          <li>
            <strong className="text-[#183D32]">Content and Scheduled Posts:</strong> Text captions, media attachments (images, video assets), publishing schedules, and tag settings created or uploaded into your TrendPost AI workspace.
          </li>
          <li>
            <strong className="text-[#183D32]">Analytics &amp; Engagement Metrics:</strong> Aggregated performance data (impressions, reach, likes, comments, and follower growth) retrieved from social media APIs to populate your dashboard insights.
          </li>
        </ul>
      </section>

      {/* Section 2 */}
      <section id="tokens-security" className="scroll-mt-24">
        <div className="flex items-center gap-2 mb-3">
          <Lock className="w-4 h-4 text-[#2E7D5B]" />
          <h2 className="text-lg font-bold text-[#183D32]">2. Social Media Access Tokens &amp; Security</h2>
        </div>
        <p className="mb-3">
          Connecting your social media profiles relies entirely on industry-standard <strong>OAuth 2.0 protocol</strong>. TrendPost AI never sees, requests, or stores your social media account passwords.
        </p>
        
        <div className="my-4 p-4 rounded-xl border border-[#D9E8DF] bg-[#FAFAF7]">
          <h3 className="text-xs font-bold text-[#183D32] uppercase tracking-wider mb-2 flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-[#2E7D5B]" />
            AES-256-GCM Token Encryption Standard
          </h3>
          <p className="text-xs text-[#183D32]/80 leading-relaxed">
            All OAuth access tokens, page tokens, and refresh tokens are encrypted on the server before database storage using authenticated <strong>AES-256-GCM encryption</strong>. Tokens are never exposed to browser clients, client-side JavaScript bundles, or logged in telemetry.
          </p>
        </div>

        <p>
          We request strictly minimal scopes required for core functionality (e.g., <code>instagram_business_basic</code>, <code>instagram_business_content_publish</code>, <code>pages_show_list</code>). We never request permissions to read private personal messages outside customer support workflows or access personal data beyond your authorized business profiles.
        </p>
      </section>

      {/* Section 3 */}
      <section id="usage" className="scroll-mt-24">
        <div className="flex items-center gap-2 mb-3">
          <Share2 className="w-4 h-4 text-[#2E7D5B]" />
          <h2 className="text-lg font-bold text-[#183D32]">3. How We Use Your Data</h2>
        </div>
        <p className="mb-3">
          We use collected information solely to operate, improve, and deliver our SaaS platform:
        </p>
        <ul className="space-y-2 pl-4 list-disc marker:text-[#2E7D5B]">
          <li>Publishing scheduled posts and media to your designated social media profiles at the times you select.</li>
          <li>Fetching post metrics and account performance to display visual charts and ROI analytics.</li>
          <li>Providing AI-assisted caption generation and trend discovery based on your explicit inputs.</li>
          <li>Delivering critical account notifications, security alerts, and customer support responses.</li>
        </ul>
      </section>

      {/* Section 4 */}
      <section id="third-party" className="scroll-mt-24">
        <div className="flex items-center gap-2 mb-3">
          <Globe className="w-4 h-4 text-[#2E7D5B]" />
          <h2 className="text-lg font-bold text-[#183D32]">4. Third-Party Platform API Compliance</h2>
        </div>
        <p className="mb-3">
          TrendPost AI strictly adheres to the developer policies and platform terms of all supported networks:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-3">
          <div className="p-3 rounded-lg border border-[#E4EAE6] bg-white text-xs">
            <span className="font-bold text-[#183D32] block mb-1">Meta Platform Terms</span>
            Compliant with Meta Developer Policies and Instagram Graph API terms for publishing, insights, and data handling.
          </div>
          <div className="p-3 rounded-lg border border-[#E4EAE6] bg-white text-xs">
            <span className="font-bold text-[#183D32] block mb-1">Google &amp; YouTube Terms</span>
            Compliant with Google API Services User Data Policy and YouTube Developer Terms of Service.
          </div>
          <div className="p-3 rounded-lg border border-[#E4EAE6] bg-white text-xs">
            <span className="font-bold text-[#183D32] block mb-1">X (Twitter) Developer Agreement</span>
            Adheres to X API rules prohibiting unauthorized automation or spam behavior.
          </div>
          <div className="p-3 rounded-lg border border-[#E4EAE6] bg-white text-xs">
            <span className="font-bold text-[#183D32] block mb-1">LinkedIn &amp; TikTok APIs</span>
            Authorized integration adhering to member data protection and content posting guidelines.
          </div>
        </div>
        <p className="text-xs text-[#183D32]/75">
          <strong className="text-[#183D32]">Zero Data Selling:</strong> We do not sell, rent, monetize, or transfer your personal information or connected account tokens to third-party data brokers, marketers, or advertisers under any circumstances.
        </p>
      </section>

      {/* Section 5 */}
      <section id="storage-protection" className="scroll-mt-24">
        <div className="flex items-center gap-2 mb-3">
          <EyeOff className="w-4 h-4 text-[#2E7D5B]" />
          <h2 className="text-lg font-bold text-[#183D32]">5. Data Storage &amp; Protection</h2>
        </div>
        <p className="mb-2">
          We implement rigorous technical and organizational safeguards to prevent unauthorized access, alteration, or disclosure of user data:
        </p>
        <div className="space-y-2 text-xs">
          <div className="flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#2E7D5B] shrink-0 mt-0.5" />
            <span><strong>Encryption in Transit:</strong> All HTTP traffic is enforced over TLS 1.3 / HTTPS encryption.</span>
          </div>
          <div className="flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#2E7D5B] shrink-0 mt-0.5" />
            <span><strong>Encryption at Rest:</strong> Database volumes and access tokens are secured using AES-256 encryption.</span>
          </div>
          <div className="flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#2E7D5B] shrink-0 mt-0.5" />
            <span><strong>Access Controls:</strong> Strict least-privilege role access for production environments with audit logging.</span>
          </div>
        </div>
      </section>

      {/* Section 6 */}
      <section id="retention-rights" className="scroll-mt-24">
        <div className="flex items-center gap-2 mb-3">
          <FileText className="w-4 h-4 text-[#2E7D5B]" />
          <h2 className="text-lg font-bold text-[#183D32]">6. Data Retention &amp; Your Legal Rights</h2>
        </div>
        <p className="mb-3">
          We retain your information only as long as your workspace account remains active. Disconnecting any individual social media account triggers an <strong>immediate purge and revocation</strong> of that channel&apos;s stored OAuth access tokens.
        </p>
        <p className="mb-3">
          Under regulations such as GDPR and CCPA, you have the right to:
        </p>
        <ul className="space-y-1.5 pl-4 list-disc marker:text-[#2E7D5B] text-xs">
          <li>Access the personal data we hold about you.</li>
          <li>Request correction of inaccurate or incomplete information.</li>
          <li>Request complete deletion (erasure) of your account and associated records.</li>
          <li>Revoke consent for social media publishing at any time.</li>
        </ul>
      </section>

      {/* Section 7 */}
      <section id="contact" className="scroll-mt-24 border-t border-[#E4EAE6] pt-8">
        <h2 className="text-lg font-bold text-[#183D32] mb-2">7. Contact &amp; Privacy Inquiries</h2>
        <p className="text-xs text-[#183D32]/80 leading-relaxed mb-4">
          For any questions regarding this Privacy Policy, compliance audits, or data protection practices, please contact our designated privacy team:
        </p>
        <div className="p-4 rounded-xl border border-[#D9E8DF] bg-[#FAFAF7] inline-block">
          <span className="text-xs font-bold text-[#183D32] block">TrendPost AI Data Protection Office</span>
          <span className="text-xs text-[#183D32]/80">Email: <a href="mailto:privacy@trendpost.ai" className="font-semibold text-[#2E7D5B] underline">privacy@trendpost.ai</a></span>
        </div>
      </section>
    </div>
  );
}
