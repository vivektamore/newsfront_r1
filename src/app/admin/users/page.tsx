import React from 'react';

export default function AdminUsersPage() {
  const roles = [
    { name: 'Super Admin', permissions: 'Full root access, API keys, database mutations, user role assignment' },
    { name: 'Managing Editor', permissions: 'Final publication approvals, editorial calendar scheduling, author assignments' },
    { name: 'Section Editor', permissions: 'Channel reviews (AI, SEO, Marketing), draft approvals, headline revisions' },
    { name: 'Author / Fellow', permissions: 'Draft authoring, revision proposals, source citation attachment' },
    { name: 'SEO Specialist', permissions: 'Metadata overrides, 301 redirects, schema validation, robots.txt management' },
  ];

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="pb-4 border-b border-[#e2e8f0]">
        <h1 className="font-headline text-2xl font-extrabold text-[#0b1c30]">
          Users, RBAC Roles & Newsroom Security
        </h1>
        <p className="text-xs text-[#434655] mt-0.5">
          Role-Based Access Control matrix enforced server-side across all publishing and API mutations.
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-[#e2e8f0] p-6 shadow-sm space-y-4">
        <h3 className="font-headline text-base font-bold text-[#0b1c30]">
          Configured Role Permissions Hierarchy
        </h3>

        <div className="space-y-3">
          {roles.map((r) => (
            <div key={r.name} className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-sm text-[#0b1c30]">{r.name}</span>
                <span className="px-2 py-0.5 rounded-full bg-[#eff4ff] text-[#2563eb] text-[10px] font-bold uppercase">
                  Server Enforced
                </span>
              </div>
              <p className="text-xs text-slate-600">{r.permissions}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
