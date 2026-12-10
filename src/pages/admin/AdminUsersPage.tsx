import { assetUrl } from '../../lib/asset';
import { useMemo, useState } from 'react';
import { AdminShell } from '../../components/AdminShell';
import { useFasl } from '../../context/FaslContext';
import type { AdminUserRecord } from '../../types/fasl';

export function AdminUsersPage() {
  const { adminUsers, updateAdminUserStatus, showToast } = useFasl();
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('All Roles');
  const [statusFilter, setStatusFilter] = useState<'All' | AdminUserRecord['status']>('All');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return adminUsers.filter((u) => {
      if (
        q &&
        !u.name.toLowerCase().includes(q) &&
        !u.email.toLowerCase().includes(q) &&
        !u.handle.toLowerCase().includes(q)
      ) {
        return false;
      }
      if (roleFilter !== 'All Roles' && u.role !== roleFilter) return false;
      if (statusFilter !== 'All' && u.status !== statusFilter) return false;
      return true;
    });
  }, [adminUsers, search, roleFilter, statusFilter]);

  return (
    <AdminShell searchValue={search} onSearchChange={setSearch}>
      {/* Top Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-[11.5px] font-bold uppercase tracking-[0.8px] text-[#7c5800]">
            READER DIRECTORY &amp; ATTESTATION ENGINE
          </p>
          <h1 className="font-editorial mt-1 text-[30px] font-bold text-[#013626]">
            Manage Users &amp; Campus Verification
          </h1>
        </div>
        <span className="inline-flex items-center gap-2 rounded-full bg-[#bbeed5] px-3.5 py-1.5 text-[12px] font-bold text-[#013626]">
          <span className="size-2 rounded-full bg-[#013626]" />
          Live Supreme Council .edu.eg Sync
        </span>
      </div>

      {/* 3 Summary KPI Cards */}
      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="rounded-[14px] bg-white p-5 shadow-xs ring-1 ring-[#e6e2d9]">
          <p className="text-[12px] font-bold uppercase text-[#717974]">TOTAL POPULATION</p>
          <p className="mt-2 text-[26px] font-bold text-[#013626]">{adminUsers.length} Readers</p>
          <div className="mt-3 h-2 w-full rounded-full bg-[#ece8df]">
            <div className="h-full w-[84%] rounded-full bg-[#013626]" />
          </div>
          <p className="mt-1.5 text-[11.5px] text-[#414944]">
            Minya, Cairo &amp; Regional University Ring
          </p>
        </div>

        <div className="rounded-[14px] bg-white p-5 shadow-xs ring-1 ring-[#e6e2d9]">
          <p className="text-[12px] font-bold uppercase text-[#717974]">ACADEMIC ATTESTATION RATE</p>
          <p className="mt-2 text-[26px] font-bold text-[#013626]">83.7%</p>
          <div className="mt-2 flex gap-4 text-[12px] text-[#414944]">
            <span>
              Verified: <strong className="text-[#013626]">11,964</strong>
            </span>
            <span>
              OCR Queue: <strong className="text-[#7c5800]">188</strong>
            </span>
          </div>
        </div>

        <div className="rounded-[14px] bg-white p-5 shadow-xs ring-1 ring-[#e6e2d9]">
          <p className="text-[12px] font-bold uppercase text-[#717974]">COMPLIANCE &amp; RISK BASE</p>
          <p className="mt-2 text-[26px] font-bold text-[#013626]">99.1% Clean</p>
          <p className="mt-2 text-[12px] text-[#414944]">
            {adminUsers.filter((u) => u.status === 'Suspended' || u.status === 'Under Investigation').length}{' '}
            accounts flagged for manual review
          </p>
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-[12px] bg-white p-4 shadow-xs ring-1 ring-[#e6e2d9]">
        <div className="flex flex-wrap items-center gap-2.5">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search name, @handle, .edu.eg email..."
            className="h-[38px] w-64 rounded-[8px] border border-[#e6e2d9] bg-[#fdf9f0] px-3 text-[13px]"
          />
          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="h-[38px] rounded-[8px] border border-[#e6e2d9] bg-white px-3 text-[13px]"
          >
            <option>All Roles</option>
            <option>Verified Seller</option>
            <option>Student Reader</option>
          </select>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as typeof statusFilter)}
            className="h-[38px] rounded-[8px] border border-[#e6e2d9] bg-white px-3 text-[13px]"
          >
            <option value="All">All Statuses</option>
            <option value="Verified">Verified</option>
            <option value="Under Investigation">Under Investigation</option>
            <option value="Suspended">Suspended</option>
          </select>
        </div>

        <button
          type="button"
          onClick={() => {
            const pending = adminUsers.filter(
              (u) => u.status === 'Pending OCR' || u.status === 'Under Investigation'
            );
            pending.forEach((u) => updateAdminUserStatus(u.id, 'Verified'));
            showToast(
              pending.length > 0
                ? `Verified ${pending.length} pending accounts`
                : 'No pending OCR accounts in queue'
            );
          }}
          className="rounded-[8px] bg-[#1e4d3b] px-4 py-2 text-[12.5px] font-semibold text-white"
        >
          Batch Verify OCR Queue
        </button>
      </div>

      {/* Directory Table */}
      <div className="mt-5 overflow-x-auto rounded-[16px] bg-white shadow-xs ring-1 ring-[#e6e2d9]">
        <table className="w-full text-left text-[13px]">
          <thead className="border-b border-[#e6e2d9] bg-[#fdf9f0] text-[11px] font-bold uppercase text-[#717974]">
            <tr>
              <th className="px-4 py-3">Member</th>
              <th className="px-4 py-3">Role &amp; Campus</th>
              <th className="px-4 py-3">Contact &amp; Email</th>
              <th className="px-4 py-3">Activity</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#e6e2d9]/70">
            {filtered.map((u) => (
              <tr key={u.id} className="hover:bg-[#fdf9f0]">
                <td className="px-4 py-3.5">
                  <div className="flex items-center gap-3">
                    {u.avatar ? (
                      <img src={assetUrl(u.avatar)} alt={u.name} className="size-9 rounded-full object-cover" />
                    ) : (
                      <span className="flex size-9 items-center justify-center rounded-full bg-[#ece8df] font-bold text-[#013626]">
                        {u.initials}
                      </span>
                    )}
                    <div>
                      <p className="font-bold text-[#013626]">{u.name}</p>
                      <p className="text-[11.5px] text-[#717974]">
                        {u.handle} · Trust {u.trustScore}%
                      </p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3.5">
                  <p className="font-semibold text-[#1c1c16]">{u.role}</p>
                  <p className="text-[11.5px] text-[#717974]">{u.university}</p>
                </td>
                <td className="px-4 py-3.5">
                  <p className="text-[#1c1c16]">{u.phone}</p>
                  <p className="text-[11.5px] text-[#717974]">{u.email}</p>
                </td>
                <td className="px-4 py-3.5 text-[#414944]">{u.activitySummary}</td>
                <td className="px-4 py-3.5">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                      u.status === 'Verified'
                        ? 'bg-[#bbeed5] text-[#013626]'
                        : u.status === 'Under Investigation'
                        ? 'bg-[#ffdea8] text-[#6f4e00]'
                        : 'bg-red-100 text-red-700'
                    }`}
                  >
                    {u.status}
                  </span>
                </td>
                <td className="px-4 py-3.5 text-right">
                  <div className="inline-flex gap-1.5">
                    {u.status !== 'Verified' && (
                      <button
                        type="button"
                        onClick={() => updateAdminUserStatus(u.id, 'Verified')}
                        className="rounded-[6px] bg-[#013626] px-2.5 py-1 text-[11.5px] font-semibold text-white"
                      >
                        Verify
                      </button>
                    )}
                    {u.status !== 'Suspended' && (
                      <button
                        type="button"
                        onClick={() => updateAdminUserStatus(u.id, 'Suspended')}
                        className="rounded-[6px] bg-red-100 px-2.5 py-1 text-[11.5px] font-semibold text-red-700"
                      >
                        Suspend
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Bottom Attestation Pipeline & Security Feed */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section className="rounded-[16px] bg-white p-6 shadow-xs ring-1 ring-[#e6e2d9] lg:col-span-8">
          <h2 className="font-editorial text-[18px] font-bold text-[#013626]">
            Automated Student Attestation Pipeline
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-4">
            {[
              {
                step: '1. Mobile OTP',
                desc: '+20 Egyptian carrier bind with 2FA fraud token.',
                stat: '99.4% Pass',
              },
              {
                step: '2. ID OCR Parsing',
                desc: 'Tesseract EG engine reads National ID & faculty card.',
                stat: '91.8% Pass',
              },
              {
                step: '3. Council Validation',
                desc: 'Supreme Council domain handshake (.edu.eg checks).',
                stat: '87.2% Pass',
              },
              {
                step: '4. Manual Registrar',
                desc: 'Human review queue for blurry IDs or edge faculties.',
                stat: '188 in Queue',
              },
            ].map((s) => (
              <div key={s.step} className="rounded-[12px] bg-[#f7f3ea] p-3.5">
                <p className="text-[13px] font-bold text-[#013626]">{s.step}</p>
                <p className="mt-1 text-[11.5px] text-[#414944]">{s.desc}</p>
                <p className="mt-2 text-[11.5px] font-bold text-[#1e4d3b]">{s.stat}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-[16px] bg-white p-5 shadow-xs ring-1 ring-[#e6e2d9] lg:col-span-4">
          <h2 className="font-editorial text-[18px] font-bold text-[#013626]">
            Security Incident Feed
          </h2>
          <div className="mt-3 flex flex-col gap-2.5 text-[12px]">
            <div className="rounded-[8px] bg-red-50 p-3 text-red-800">
              <strong>Sybil IP Block:</strong> 3 disposable tempmail accounts blocked at Nasr City
              gateway.
            </div>
            <div className="rounded-[8px] bg-[#fdf4df] p-3 text-[#6f4e00]">
              <strong>OCR Blur Alert:</strong> Faculty ID #ASU-8831 flagged for manual registrar.
            </div>
          </div>
        </section>
      </div>
    </AdminShell>
  );
}
