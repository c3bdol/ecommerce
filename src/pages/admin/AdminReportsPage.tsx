import { assetUrl } from '../../lib/asset';
import { useState } from 'react';
import { AdminShell } from '../../components/AdminShell';
import { useFasl } from '../../context/FaslContext';
import type { DisputeReport } from '../../types/fasl';

export function AdminReportsPage() {
  const { disputes, resolveDispute } = useFasl();
  const [selectedId, setSelectedId] = useState(disputes[0]?.id || '#REP-409');
  const [statusTab, setStatusTab] = useState<'All' | DisputeReport['status']>('All');
  const [rationale, setRationale] = useState('');
  const [search, setSearch] = useState('');

  const filtered = disputes.filter((d) => {
    if (statusTab !== 'All' && d.status !== statusTab) return false;
    if (
      search &&
      !d.id.toLowerCase().includes(search.toLowerCase()) &&
      !d.bookTitle.toLowerCase().includes(search.toLowerCase())
    ) {
      return false;
    }
    return true;
  });

  const activeCase = disputes.find((d) => d.id === selectedId) || disputes[0];

  const handleRuling = (newStatus: DisputeReport['status']) => {
    resolveDispute(activeCase.id, newStatus, rationale);
    setRationale('');
  };

  return (
    <AdminShell searchValue={search} onSearchChange={setSearch}>
      {/* Top Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-[11.5px] font-bold uppercase tracking-[0.8px] text-[#7c5800]">
            TRUST &amp; ESCROW ADJUDICATION CONSOLE
          </p>
          <h1 className="font-editorial mt-1 text-[30px] font-bold text-[#013626]">
            Marketplace Dispute Resolution
          </h1>
        </div>

        <div className="rounded-[12px] bg-white px-4 py-2.5 shadow-xs ring-1 ring-[#e6e2d9]">
          <p className="text-[11px] font-bold uppercase text-[#717974]">LIVE SLA PERFORMANCE</p>
          <p className="text-[14px] font-bold text-[#013626]">
            4.2h Avg Resolution · 98.6% Escrow Integrity
          </p>
        </div>
      </div>

      {/* 4 KPI Mosaic */}
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-[14px] bg-white p-4 shadow-xs ring-1 ring-[#e6e2d9]">
          <p className="text-[12px] font-semibold text-[#717974]">Open Incidents</p>
          <p className="mt-1 text-[24px] font-bold text-[#013626]">
            {disputes.filter((d) => d.status !== 'Resolved').length}
          </p>
        </div>
        <div className="rounded-[14px] bg-white p-4 shadow-xs ring-1 ring-[#e6e2d9]">
          <p className="text-[12px] font-semibold text-[#717974]">Resolution Time</p>
          <p className="mt-1 text-[24px] font-bold text-[#013626]">4.2 hrs</p>
        </div>
        <div className="rounded-[14px] bg-white p-4 shadow-xs ring-1 ring-[#e6e2d9]">
          <p className="text-[12px] font-semibold text-[#717974]">Contested Escrow Locked</p>
          <p className="mt-1 text-[24px] font-bold text-[#7c5800]">
            {disputes
              .filter((d) => d.status !== 'Resolved')
              .reduce((sum, d) => sum + d.escrowAmountEgp, 0)
              .toLocaleString()}{' '}
            EGP
          </p>
        </div>
        <div className="rounded-[14px] bg-white p-4 shadow-xs ring-1 ring-[#e6e2d9]">
          <p className="text-[12px] font-semibold text-[#717974]">Trust Penalties Enforced</p>
          <p className="mt-1 text-[24px] font-bold text-red-700">3 This Month</p>
        </div>
      </div>

      {/* Main Split Workspace */}
      <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-12">
        {/* Left: Triage Queue */}
        <div className="flex flex-col gap-4 xl:col-span-5">
          <div className="flex flex-wrap gap-1.5">
            {(['All', 'Escrow Locked', 'Open Investigation', 'Resolved'] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setStatusTab(t)}
                className={`rounded-full px-3 py-1 text-[12px] font-semibold ${
                  statusTab === t
                    ? 'bg-[#013626] text-white'
                    : 'bg-white text-[#414944] ring-1 ring-[#e6e2d9]'
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-3">
            {filtered.map((rep) => {
              const selected = rep.id === activeCase.id;
              return (
                <button
                  key={rep.id}
                  type="button"
                  onClick={() => setSelectedId(rep.id)}
                  className={`rounded-[14px] p-4 text-left transition ${
                    selected
                      ? 'border-2 border-[#013626] bg-white shadow-sm'
                      : 'border border-[#e6e2d9] bg-white hover:bg-[#fdf9f0]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[13px] font-bold text-[#013626]">
                      {rep.id} · {rep.orderId}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10.5px] font-bold ${
                        rep.priority === 'Urgent'
                          ? 'bg-red-100 text-red-700'
                          : rep.priority === 'High'
                          ? 'bg-[#ffdea8] text-[#6f4e00]'
                          : 'bg-[#ece8df] text-[#414944]'
                      }`}
                    >
                      {rep.priority}
                    </span>
                  </div>
                  <p className="font-editorial mt-1.5 text-[16px] font-bold text-[#013626]">
                    {rep.bookTitle}
                  </p>
                  <p className="mt-1 text-[12px] text-[#414944]">
                    {rep.category} · {rep.escrowAmountEgp} EGP Escrow
                  </p>
                  <div className="mt-2 flex items-center justify-between text-[11.5px]">
                    <span className="text-[#717974]">{rep.hubCorridor}</span>
                    <span className="font-bold text-[#1e4d3b]">{rep.status}</span>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="rounded-[14px] bg-[#f1eee5] p-4 text-[12.5px] text-[#414944]">
            <p className="font-bold text-[#013626]">Cairo Hub Delivery Dispute Map</p>
            <p className="mt-1">
              Courier inspection rejections concentrated in Nasr City and Maadi dispatch corridors.
              Cross-referenced with local logistics drivers.
            </p>
          </div>
        </div>

        {/* Right: Focused Case Audit & Binding Adjudication Console */}
        <section className="rounded-[16px] bg-white p-6 shadow-xs ring-1 ring-[#e6e2d9] xl:col-span-7">
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#e6e2d9] pb-4">
            <div>
              <span className="font-mono text-[12px] font-bold text-[#7c5800]">
                CASE DOSSIER {activeCase.id} · {activeCase.orderId}
              </span>
              <h2 className="font-editorial mt-1 text-[22px] font-bold text-[#013626]">
                {activeCase.bookTitle}
              </h2>
              <p className="text-[12.5px] text-[#414944]">
                {activeCase.edition} · Locked Escrow:{' '}
                <strong>{activeCase.escrowAmountEgp} EGP</strong>
              </p>
            </div>
            <span className="rounded-full bg-[#ffdea8] px-3 py-1 text-[12px] font-bold text-[#6f4e00]">
              {activeCase.status}
            </span>
          </div>

          {/* Claimant vs Respondent */}
          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-[12px] bg-[#fdf9f0] p-4 ring-1 ring-[#e6e2d9]">
              <p className="text-[11px] font-bold uppercase text-[#1e4d3b]">
                CLAIMANT STATEMENT ({activeCase.claimantName})
              </p>
              <p className="mt-2 text-[13px] italic leading-[20px] text-[#414944]">
                &ldquo;{activeCase.claimantQuote}&rdquo;
              </p>

              {activeCase.evidencePhotos.length > 0 && (
                <div className="mt-3">
                  <p className="text-[10.5px] font-bold uppercase text-[#717974]">
                    SUBMITTED PHOTOGRAPHIC EVIDENCE
                  </p>
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    {activeCase.evidencePhotos.map((ph) => (
                      <div key={ph.label} className="overflow-hidden rounded-[8px] ring-1 ring-[#e6e2d9]">
                        <img src={assetUrl(ph.src)} alt={ph.label} className="h-20 w-full object-cover" />
                        <p className="bg-white px-2 py-1 font-mono text-[9.5px] font-bold text-[#013626]">
                          {ph.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <p className="mt-3 rounded-[8px] bg-[#bbeed5]/60 p-2.5 text-[11.5px] font-semibold text-[#013626]">
                {activeCase.courierNote}
              </p>
            </div>

            <div className="rounded-[12px] bg-[#f7f3ea] p-4 ring-1 ring-[#e6e2d9]">
              <p className="text-[11px] font-bold uppercase text-[#7c5800]">
                RESPONDENT DEFENSE ({activeCase.respondentName})
              </p>
              <p className="mt-2 text-[13px] italic leading-[20px] text-[#414944]">
                &ldquo;{activeCase.respondentDefense}&rdquo;
              </p>

              <div className="mt-4 rounded-[8px] bg-white p-3">
                <p className="text-[10.5px] font-bold uppercase text-[#717974]">
                  SELLER TRUST PROFILE &amp; RISK METRICS
                </p>
                <div className="mt-2 flex items-center justify-between text-[13px] font-bold text-[#013626]">
                  <span>Trust Score</span>
                  <span>{activeCase.sellerTrustScore}%</span>
                </div>
                <div className="mt-1.5 h-2 w-full rounded-full bg-[#e6e2d9]">
                  <div
                    className="h-full rounded-full bg-red-600"
                    style={{ width: `${activeCase.sellerTrustScore}%` }}
                  />
                </div>
                <p className="mt-2 text-[11.5px] text-red-700">{activeCase.priorInfractions}</p>
              </div>
            </div>
          </div>

          {/* Courier Audit Log */}
          <div className="mt-5 rounded-[12px] bg-[#1c1c16] p-4 font-mono text-[11.5px] text-[#e6e2d9]">
            <p className="mb-2 text-[10.5px] font-bold uppercase tracking-[0.8px] text-[#fdbf40]">
              COURIER HANDHELD AUDIT LOG
            </p>
            <div className="flex flex-col gap-1.5">
              {activeCase.auditLogs.map((log, i) => (
                <p key={i}>
                  <span className="text-[#8cbda6]">{log.time}</span> {log.text}
                </p>
              ))}
            </div>
          </div>

          {/* Binding Adjudication Action Panel */}
          <div className="mt-5 border-t border-[#e6e2d9] pt-5">
            <label className="text-[12.5px] font-bold text-[#013626]">
              Adjudicator Rationale &amp; Case Notes (Required for audit trail)
            </label>
            <textarea
              rows={2}
              value={rationale}
              onChange={(e) => setRationale(e.target.value)}
              placeholder="State formal grounds for ruling referencing Courier Attestation #CUR-INSPECT-773 and seller prior warning record..."
              className="mt-2 w-full rounded-[10px] border border-[#e6e2d9] bg-[#fdf9f0] p-3 text-[13px]"
            />

            <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => handleRuling('Resolved')}
                className="h-[42px] rounded-[8px] bg-[#013626] text-[13px] font-semibold text-white hover:bg-[#1e4d3b]"
              >
                Rule for Buyer (Refund Escrow)
              </button>
              <button
                type="button"
                onClick={() => handleRuling('Resolved')}
                className="h-[42px] rounded-[8px] bg-[#fdbf40] text-[13px] font-bold text-[#5e4200]"
              >
                Partial Settlement (50/50 Credits)
              </button>
              <button
                type="button"
                onClick={() => handleRuling('Resolved')}
                className="h-[42px] rounded-[8px] bg-[#ece8df] text-[13px] font-semibold text-[#013626]"
              >
                Rule for Seller (Release Payout)
              </button>
              <button
                type="button"
                onClick={() => handleRuling('Escalated')}
                className="h-[42px] rounded-[8px] bg-red-600 text-[13px] font-semibold text-white hover:bg-red-700"
              >
                Fraud Protocol / Suspend Seller
              </button>
            </div>
          </div>
        </section>
      </div>
    </AdminShell>
  );
}
