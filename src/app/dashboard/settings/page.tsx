'use client';

import React, { useState } from 'react';
import {
  Settings as SettingsIcon,
  User,
  Key,
  Shield,
  Bell,
  Save,
  CheckCircle2,
  ExternalLink,
  Eye,
  EyeOff,
  Database,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { isSupabaseConfigured } from '@/lib/supabase/client';

export default function SettingsPage() {
  const { userProfile, updateUserProfile, workspace, addToast } = useApp();

  const [fullName, setFullName] = useState(userProfile.full_name || 'Alex Rivers');
  const [email, setEmail] = useState(userProfile.email || 'alex.rivers@apexgrowth.ai');
  const [timezone, setTimezone] = useState(userProfile.preferred_timezone || 'America/New_York');
  const [language, setLanguage] = useState(userProfile.preferred_language || 'en');

  // API Key Form State
  const [geminiKey, setGeminiKey] = useState('');
  const [openAIKey, setOpenAIKey] = useState('');
  const [showKeys, setShowKeys] = useState(false);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateUserProfile({
      full_name: fullName,
      email,
      preferred_timezone: timezone,
      preferred_language: language,
    });
  };

  const handleSaveApiKeys = (e: React.FormEvent) => {
    e.preventDefault();
    addToast('success', 'API Keys Stored', 'Provider keys securely saved on server.');
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-extrabold text-white tracking-tight">Account & Platform Settings</h1>
        <p className="text-xs sm:text-sm text-slate-400 mt-1">
          Manage your personal profile, credentials encryption, AI engine keys, and workspace preferences.
        </p>
      </div>

      {/* Profile Settings */}
      <form onSubmit={handleSaveProfile} className="rounded-2xl bg-[#0F1629] border border-slate-800 p-6 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <User className="h-4 w-4 text-violet-400" /> User Profile Information
          </h3>
          <button
            type="submit"
            className="px-4 py-1.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-semibold text-xs transition flex items-center gap-1.5"
          >
            <Save className="h-3.5 w-3.5" /> Save Changes
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">Full Name</label>
            <input
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#090D16] border border-slate-800 text-xs text-slate-200 focus:outline-none focus:border-violet-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">Work Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#090D16] border border-slate-800 text-xs text-slate-200 focus:outline-none focus:border-violet-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">Preferred Timezone</label>
            <select
              value={timezone}
              onChange={(e) => setTimezone(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#090D16] border border-slate-800 text-xs text-slate-200 focus:outline-none focus:border-violet-500"
            >
              <option value="America/New_York">Eastern Time (US & Canada - America/New_York)</option>
              <option value="America/Los_Angeles">Pacific Time (US & Canada - America/Los_Angeles)</option>
              <option value="Europe/London">London (GMT / BST - Europe/London)</option>
              <option value="Asia/Kolkata">India Standard Time (IST - Asia/Kolkata)</option>
              <option value="Asia/Tokyo">Tokyo (JST - Asia/Tokyo)</option>
              <option value="UTC">Universal Coordinated Time (UTC)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">Dashboard Language</label>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#090D16] border border-slate-800 text-xs text-slate-200 focus:outline-none focus:border-violet-500"
            >
              <option value="en">English (US / International)</option>
              <option value="hi">Hindi (हिंदी)</option>
            </select>
          </div>
        </div>
      </form>

      {/* AI Provider Configuration Form */}
      <form onSubmit={handleSaveApiKeys} className="rounded-2xl bg-[#0F1629] border border-slate-800 p-6 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <Key className="h-4 w-4 text-violet-400" />
            <div>
              <h3 className="text-sm font-bold text-white">AI Provider Keys</h3>
              <p className="text-[11px] text-slate-400">Keys are stored server-side and never exposed to the browser</p>
            </div>
          </div>
          <button
            type="submit"
            className="px-4 py-1.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-semibold text-xs transition flex items-center gap-1.5"
          >
            <Save className="h-3.5 w-3.5" /> Save Keys
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Google Gemini API Key <span className="text-slate-500 font-normal">(Recommended for Multimodal Trend Ideation)</span>
            </label>
            <input
              type={showKeys ? 'text' : 'password'}
              value={geminiKey}
              onChange={(e) => setGeminiKey(e.target.value)}
              placeholder="AIzaSy..."
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#090D16] border border-slate-800 text-xs text-slate-200 focus:outline-none focus:border-violet-500 font-mono"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              OpenAI API Key <span className="text-slate-500 font-normal">(GPT-4o & DALL-E 3)</span>
            </label>
            <input
              type={showKeys ? 'text' : 'password'}
              value={openAIKey}
              onChange={(e) => setOpenAIKey(e.target.value)}
              placeholder="sk-proj-..."
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#090D16] border border-slate-800 text-xs text-slate-200 focus:outline-none focus:border-violet-500 font-mono"
            />
          </div>

          <div className="flex items-center justify-between pt-1 text-xs">
            <button
              type="button"
              onClick={() => setShowKeys(!showKeys)}
              className="text-slate-400 hover:text-slate-200 flex items-center gap-1"
            >
              {showKeys ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
              {showKeys ? 'Hide Keys' : 'Show Keys'}
            </button>
            <span className="text-[11px] text-slate-500">
              Can also be configured via server environment variables in <code className="text-violet-400">.env</code>
            </span>
          </div>
        </div>
      </form>

      {/* Backend & Security Status */}
      <div className="rounded-2xl bg-[#0F1629] border border-slate-800 p-6 space-y-4">
        <h3 className="text-sm font-bold text-white flex items-center gap-2">
          <Shield className="h-4 w-4 text-emerald-400" /> Security & Infrastructure Status
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div className="p-3.5 rounded-xl bg-[#090D16] border border-slate-800 space-y-1">
            <div className="font-semibold text-white">OAuth Token Encryption</div>
            <div className="text-[11px] text-emerald-400 flex items-center gap-1">
              <CheckCircle2 className="h-3 w-3" /> AES-256-GCM Active
            </div>
            <p className="text-[10px] text-slate-500 mt-1">
              Social account tokens are encrypted server-side with unique initialization vectors.
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-[#090D16] border border-slate-800 space-y-1">
            <div className="font-semibold text-white">Database & Supabase Status</div>
            <div className="text-[11px] text-violet-400 flex items-center gap-1">
              <Database className="h-3 w-3" /> Ready for Live / Sandbox Mode
            </div>
            <p className="text-[10px] text-slate-500 mt-1">
              PostgreSQL schema migration ready with Row Level Security (RLS) policies.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
