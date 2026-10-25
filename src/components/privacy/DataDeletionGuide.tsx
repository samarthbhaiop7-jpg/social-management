import React from 'react';
import { Trash2, ShieldCheck, Mail, ExternalLink, KeyRound, AlertCircle } from 'lucide-react';

export function DataDeletionGuide() {
  return (
    <div className="mt-12 rounded-2xl border border-[#D9E8DF] bg-white p-6 sm:p-8 shadow-sm">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-[#B8F0C8]/40 border border-[#2E7D5B]/20 flex items-center justify-center text-[#183D32]">
          <Trash2 className="w-5 h-5 text-[#183D32]" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-[#183D32]">
            User Data Deletion Instructions
          </h2>
          <p className="text-xs text-[#183D32]/70">
            Compliant with Meta Platform Terms and Global Privacy Standards
          </p>
        </div>
      </div>

      <p className="text-sm text-[#183D32]/80 leading-relaxed mb-6">
        At TrendPost AI, you retain full ownership and control over your data. You can disconnect your social media accounts, revoke access tokens, or permanently delete your account and all associated records at any time.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
        {/* Method 1: Self-Service in Dashboard */}
        <div className="p-5 rounded-xl border border-[#E4EAE6] bg-[#FAFAF7] flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-6 h-6 rounded-full bg-[#183D32] text-[#FAFAF7] text-xs font-bold flex items-center justify-center">1</span>
              <h3 className="text-sm font-bold text-[#183D32]">Self-Service in TrendPost Dashboard</h3>
            </div>
            <p className="text-xs text-[#183D32]/70 leading-relaxed mb-4">
              Instant revocation of OAuth tokens and individual channel disconnections.
            </p>
            <ol className="text-xs text-[#183D32]/80 space-y-2 list-decimal list-inside">
              <li>Log in to your TrendPost AI dashboard.</li>
              <li>Navigate to <strong className="text-[#183D32]">Connected Accounts</strong>.</li>
              <li>Click <strong className="text-[#183D32]">Disconnect</strong> next to any social profile.</li>
              <li>To delete your entire account, go to <strong className="text-[#183D32]">Settings &rarr; Account &rarr; Delete Account</strong>.</li>
            </ol>
          </div>
          <div className="mt-4 pt-3 border-t border-[#E4EAE6] flex items-center gap-2 text-[11px] text-[#2E7D5B] font-semibold">
            <KeyRound className="w-3.5 h-3.5" />
            Tokens immediately destroyed upon disconnect
          </div>
        </div>

        {/* Method 2: Revoke Directly via Meta / Instagram */}
        <div className="p-5 rounded-xl border border-[#E4EAE6] bg-[#FAFAF7] flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-6 h-6 rounded-full bg-[#183D32] text-[#FAFAF7] text-xs font-bold flex items-center justify-center">2</span>
              <h3 className="text-sm font-bold text-[#183D32]">Revoke Directly via Instagram / Meta</h3>
            </div>
            <p className="text-xs text-[#183D32]/70 leading-relaxed mb-4">
              You can instantly sever TrendPost AI&apos;s permissions directly from Meta&apos;s security settings.
            </p>
            <ol className="text-xs text-[#183D32]/80 space-y-2 list-decimal list-inside">
              <li>Open Instagram on mobile or web.</li>
              <li>Go to <strong className="text-[#183D32]">Settings &amp; Privacy &rarr; Website Permissions</strong>.</li>
              <li>Select <strong className="text-[#183D32]">Apps and Websites</strong>.</li>
              <li>Locate <strong className="text-[#183D32]">TrendPost AI</strong> in the Active list and click <strong className="text-[#183D32]">Remove</strong>.</li>
            </ol>
          </div>
          <div className="mt-4 pt-3 border-t border-[#E4EAE6] flex items-center gap-2 text-[11px] text-[#183D32]/70">
            <ExternalLink className="w-3.5 h-3.5" />
            Controlled directly by your Meta security controls
          </div>
        </div>
      </div>

      {/* Email deletion request box */}
      <div className="p-4 rounded-xl bg-[#D9E8DF]/30 border border-[#D9E8DF] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Mail className="w-5 h-5 text-[#2E7D5B] shrink-0" />
          <div>
            <h4 className="text-xs font-bold text-[#183D32]">Dedicated Privacy &amp; Data Deletion Email</h4>
            <p className="text-xs text-[#183D32]/80">
              Email us at <a href="mailto:privacy@trendpost.ai" className="font-semibold underline hover:text-[#2E7D5B]">privacy@trendpost.ai</a> from your registered address.
            </p>
          </div>
        </div>
        <div className="text-[11px] text-[#183D32]/70 bg-white px-3 py-1.5 rounded-lg border border-[#D9E8DF] font-medium shrink-0">
          Turnaround: Within 30 days
        </div>
      </div>

      <div className="mt-4 flex items-center gap-2 text-[11px] text-[#183D32]/60">
        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
        <span>Upon deletion confirmation, all user data, encrypted tokens, draft posts, and synced metrics are permanently purged from active databases and backups.</span>
      </div>
    </div>
  );
}
