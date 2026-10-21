'use client';

import React, { useState } from 'react';
import {
  Users,
  Briefcase,
  UserPlus,
  Shield,
  Clock,
  CheckCircle2,
  Trash2,
  Mail,
  FileCheck,
  Activity,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { initialAuditLogs } from '@/lib/mock-data';
import { formatDate } from '@/lib/utils';

export default function TeamsWorkspacePage() {
  const { workspace, workspaceMembers, inviteMember, removeMember, addToast } = useApp();

  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState<'admin' | 'editor' | 'viewer'>('editor');
  const [showInviteModal, setShowInviteModal] = useState(false);

  const handleSendInvite = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteEmail) return;
    inviteMember(inviteEmail, inviteRole);
    setInviteEmail('');
    setShowInviteModal(false);
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/30 text-violet-300 text-xs font-semibold mb-2">
            <Shield className="h-3.5 w-3.5 text-violet-400" />
            <span>Multi-Tenant Workspace Security & Approval Hierarchy</span>
          </div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight">Team & Agency Workspace</h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Collaborate with editors, clients, and agency managers on {workspace.name} with role-based permissions.
          </p>
        </div>

        <button
          onClick={() => setShowInviteModal(true)}
          className="px-4 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-semibold text-xs shadow-md shadow-violet-600/30 transition flex items-center gap-2"
        >
          <UserPlus className="h-4 w-4" /> Invite Team Member
        </button>
      </div>

      {/* Team Members List */}
      <div className="rounded-2xl bg-[#0F1629] border border-slate-800 p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-white">Active Workspace Members ({workspaceMembers.length})</h3>
            <p className="text-xs text-slate-400">Team members with authorized access to {workspace.name}</p>
          </div>
        </div>

        <div className="space-y-3">
          {workspaceMembers.map((member) => (
            <div
              key={member.id}
              className="p-4 rounded-xl bg-[#090D16] border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="flex items-center gap-3.5">
                <img
                  src={
                    member.profile?.avatar_url ||
                    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80'
                  }
                  alt={member.profile?.full_name || 'Member'}
                  className="w-10 h-10 rounded-full object-cover border border-slate-700"
                />
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-white text-sm">
                      {member.profile?.full_name || member.invited_email}
                    </span>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${
                        member.role === 'owner'
                          ? 'bg-violet-600/20 text-violet-300 border border-violet-500/30'
                          : member.role === 'admin'
                          ? 'bg-blue-600/20 text-blue-300 border border-blue-500/30'
                          : 'bg-slate-800 text-slate-300'
                      }`}
                    >
                      {member.role}
                    </span>
                  </div>
                  <div className="text-xs text-slate-400 font-mono mt-0.5">
                    {member.profile?.email || member.invited_email}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 text-xs text-slate-400">
                <span>Joined {formatDate(member.joined_at)}</span>
                {member.role !== 'owner' && (
                  <button
                    onClick={() => removeMember(member.id)}
                    className="p-1.5 rounded-lg bg-slate-900 hover:bg-rose-950 text-slate-400 hover:text-rose-400 border border-slate-800 transition"
                    title="Revoke Access"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Role Hierarchy & Content Approval Workflows */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Approval Workflow */}
        <div className="rounded-2xl bg-[#0F1629] border border-slate-800 p-6 space-y-3">
          <div className="flex items-center gap-2 text-white font-bold text-sm">
            <FileCheck className="h-4 w-4 text-emerald-400" />
            Content Approval Workflow
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            Content drafted by team Editors requires Admin or Owner approval before dispatching to the automated publishing queue.
          </p>
          <div className="p-3 rounded-xl bg-[#090D16] border border-slate-800 space-y-2 text-xs text-slate-400">
            <div className="flex items-center justify-between">
              <span className="text-slate-300">Editor Post Creation</span>
              <span className="text-amber-400 font-semibold">Pending Review</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-300">Admin Sign-Off</span>
              <span className="text-emerald-400 font-semibold">Auto-Approved</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-300">Dispatch to Queue</span>
              <span className="text-blue-400 font-semibold">Immediate / Scheduled</span>
            </div>
          </div>
        </div>

        {/* Security Audit Log */}
        <div className="rounded-2xl bg-[#0F1629] border border-slate-800 p-6 space-y-3">
          <div className="flex items-center gap-2 text-white font-bold text-sm">
            <Activity className="h-4 w-4 text-violet-400" />
            Workspace Audit Trail
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            Recent security and publishing events logged for compliance and client verification.
          </p>

          <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
            {initialAuditLogs.map((log) => (
              <div
                key={log.id}
                className="p-2.5 rounded-lg bg-[#090D16] border border-slate-800 text-xs flex items-center justify-between"
              >
                <div>
                  <span className="font-mono text-violet-400 font-semibold">{log.action}</span>
                  <div className="text-[10px] text-slate-500 font-mono">
                    Entity: {log.entity_type}
                  </div>
                </div>
                <span className="text-[10px] text-slate-500">{formatDate(log.created_at)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* INVITE MODAL */}
      {showInviteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in">
          <div className="max-w-md w-full bg-[#0F1629] border border-slate-700 rounded-2xl p-6 shadow-2xl relative space-y-4">
            <button
              onClick={() => setShowInviteModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white text-xs px-2 py-1 rounded"
            >
              ✕
            </button>

            <h3 className="text-base font-bold text-white">Invite Team Member</h3>
            <p className="text-xs text-slate-400">
              Send an invitation link to collaborate on {workspace.name}.
            </p>

            <form onSubmit={handleSendInvite} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={inviteEmail}
                  onChange={(e) => setInviteEmail(e.target.value)}
                  placeholder="colleague@agency.com"
                  className="w-full px-3 py-2 rounded-xl bg-[#090D16] border border-slate-800 text-xs text-slate-200 focus:outline-none focus:border-violet-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Assigned Workspace Role
                </label>
                <select
                  value={inviteRole}
                  onChange={(e) => setInviteRole(e.target.value as 'admin' | 'editor' | 'viewer')}
                  className="w-full px-3 py-2 rounded-xl bg-[#090D16] border border-slate-800 text-xs text-slate-200 focus:outline-none focus:border-violet-500"
                >
                  <option value="editor">Editor (Can create drafts & upload media)</option>
                  <option value="admin">Admin (Can approve posts, connect accounts, manage members)</option>
                  <option value="viewer">Viewer (Read-only access to analytics and calendar)</option>
                </select>
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowInviteModal(false)}
                  className="px-4 py-2 text-xs text-slate-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-semibold text-xs shadow-md shadow-violet-600/30"
                >
                  Send Invite
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
