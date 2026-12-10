import { assetUrl } from '../../lib/asset';
import { useState } from 'react';
import { AdminShell } from '../../components/AdminShell';
import { useFasl } from '../../context/FaslContext';

export function AdminListingsPage() {
  const { books, toggleListingStatus, showToast } = useFasl();
  const [search, setSearch] = useState('');
  const [tab, setTab] = useState<'All' | 'Quarantined' | 'Active'>('All');

  const allItems = [
    {
      id: 'guyton-quarantine',
      title: 'Guyton & Hall Medical Physiology (Flagged Print)',
      isbn: '978-1455770052',
      edition: 'Auto-quarantined · Piracy / Damage Alert',
      seller: 'Hassan M.',
      handle: '@hassan_m99',
      memberMeta: 'Member: 3 Days (0 Prior Sales)',
      parRange: 'Par: 380 - 450 EGP',
      price: '420 EGP',
      condition: 'Loose folios & spine tape',
      status: 'Auto-quarantined',
      thumb: assetUrl('/assets/figma/a0ee6.png'),
    },
    ...books.map((b) => ({
      id: b.id,
      title: b.title,
      isbn: b.isbn,
      edition: b.edition,
      seller: b.sellerName,
      handle: b.sellerHandle,
      memberMeta: `★ ${b.sellerRating} (${b.sellerTrades} Trades)`,
      parRange: `Par: ${Math.max(80, b.priceEgp - 30)} – ${b.priceEgp + 40} EGP`,
      price: `${b.priceEgp} EGP`,
      condition: b.conditionNote.slice(0, 42) + '...',
      status: b.listingStatus || 'Active',
      thumb: b.coverImage || assetUrl('/assets/figma/a0ee6.png'),
    })),
  ];

  const quarantinedCount = allItems.filter((item) =>
    item.status.toLowerCase().includes('quarantined')
  ).length;

  const moderationItems = allItems.filter((item) => {
    if (tab === 'Quarantined' && !item.status.toLowerCase().includes('quarantined')) return false;
    if (tab === 'Active' && item.status.toLowerCase().includes('quarantined')) return false;
    if (
      search &&
      !item.title.toLowerCase().includes(search.toLowerCase()) &&
      !item.isbn.toLowerCase().includes(search.toLowerCase())
    ) {
      return false;
    }
    return true;
  });

  return (
    <AdminShell searchValue={search} onSearchChange={setSearch}>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-[11.5px] font-bold uppercase tracking-[0.8px] text-[#7c5800]">
            MODERATION &amp; CATALOG QUALITY CONTROL
          </p>
          <h1 className="font-editorial mt-1 text-[30px] font-bold text-[#013626]">
            Listing Catalog Moderation &amp; Inventory Control
          </h1>
        </div>

        <div className="flex gap-2">
          <span className="rounded-[10px] bg-red-100 px-3.5 py-2 text-[12.5px] font-bold text-red-700">
            {quarantinedCount} Auto-Quarantined
          </span>
          <span className="rounded-[10px] bg-[#bbeed5] px-3.5 py-2 text-[12.5px] font-bold text-[#013626]">
            SLA: 99.2% Verified
          </span>
        </div>
      </div>

      {/* Tabs & Search */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">
          {(['All', 'Quarantined', 'Active'] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              className={`rounded-full px-4 py-1.5 text-[13px] font-semibold ${
                tab === t
                  ? 'bg-[#013626] text-white'
                  : 'bg-white text-[#414944] ring-1 ring-[#e6e2d9]'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search ISBN, title, e.g. Guyton..."
          className="h-[38px] w-64 rounded-[8px] border border-[#e6e2d9] bg-white px-3 text-[13px]"
        />
      </div>

      {/* Rich Moderation Table */}
      <div className="mt-5 overflow-x-auto rounded-[16px] bg-white shadow-xs ring-1 ring-[#e6e2d9]">
        <table className="w-full text-left text-[13px]">
          <thead className="border-b border-[#e6e2d9] bg-[#fdf9f0] text-[11px] font-bold uppercase text-[#717974]">
            <tr>
              <th className="px-4 py-3">Listing &amp; ISBN</th>
              <th className="px-4 py-3">Seller</th>
              <th className="px-4 py-3">Price vs Par</th>
              <th className="px-4 py-3">Inspector Note</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Moderation</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#e6e2d9]/70">
            {moderationItems.map((item) => {
              const quarantined = item.status.toLowerCase().includes('quarantined');
              return (
                <tr key={item.id} className={quarantined ? 'bg-red-50/50' : 'hover:bg-[#fdf9f0]'}>
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-3">
                      <img
                        src={assetUrl(item.thumb)}
                        alt={item.title}
                        className="h-12 w-10 rounded object-cover ring-1 ring-[#e6e2d9]"
                      />
                      <div>
                        <p className="font-bold text-[#013626]">{item.title}</p>
                        <p className="text-[11.5px] text-[#717974]">
                          ISBN: {item.isbn} · {item.edition}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3.5">
                    <p className="font-semibold text-[#1c1c16]">
                      {item.seller} <span className="text-[#717974]">{item.handle}</span>
                    </p>
                    <p className="text-[11.5px] text-[#717974]">{item.memberMeta}</p>
                  </td>
                  <td className="px-4 py-3.5">
                    <p className="font-bold text-[#013626]">{item.price}</p>
                    <p className="text-[11px] text-[#717974]">{item.parRange}</p>
                  </td>
                  <td className="px-4 py-3.5 text-[#414944]">{item.condition}</td>
                  <td className="px-4 py-3.5">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                        quarantined
                          ? 'bg-red-100 text-red-700'
                          : 'bg-[#bbeed5] text-[#013626]'
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-right">
                    <button
                      type="button"
                      onClick={() =>
                        item.id === 'guyton-quarantine'
                          ? showToast('Quarantine ruling recorded for Guyton & Hall')
                          : toggleListingStatus(item.id)
                      }
                      className="rounded-[6px] bg-[#013626] px-3 py-1 text-[11.5px] font-semibold text-white"
                    >
                      {quarantined ? 'Review Case' : 'Toggle Status'}
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Bottom Active Inspector Split Console */}
      <section className="mt-6 rounded-[16px] bg-white p-6 shadow-xs ring-1 ring-[#e6e2d9]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-[11px] font-bold uppercase text-red-700">
              ACTIVE QA INSPECTOR OVERLAY · #REP-QUAR-442
            </p>
            <h2 className="font-editorial text-[20px] font-bold text-[#013626]">
              Guyton &amp; Hall Medical Physiology — Physical &amp; OCR Audit
            </h2>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => showToast('Approved listing after manual check')}
              className="rounded-[8px] bg-[#013626] px-4 py-2 text-[12.5px] font-semibold text-white"
            >
              Approve Listing
            </button>
            <button
              type="button"
              onClick={() => showToast('Confirmed permanent piracy quarantine')}
              className="rounded-[8px] bg-red-600 px-4 py-2 text-[12.5px] font-semibold text-white"
            >
              Confirm Quarantine
            </button>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="overflow-hidden rounded-[12px] bg-[#f7f3ea] ring-1 ring-[#e6e2d9]">
            <img src={assetUrl("/assets/figma/a0ee6.png")} alt="OCR" className="h-40 w-full object-cover" />
            <div className="p-3.5">
              <p className="text-[13px] font-bold text-[#013626]">Front Cover &amp; OCR Mismatch</p>
              <p className="mt-1 text-[12px] text-[#414944]">
                ISBN barcode scan matches 2015 reprint, while seller listed 14th International Ed.
              </p>
            </div>
          </div>

          <div className="overflow-hidden rounded-[12px] bg-[#f7f3ea] ring-1 ring-[#e6e2d9]">
            <img src={assetUrl("/assets/figma/bbfae.png")} alt="Spine" className="h-40 w-full object-cover" />
            <div className="p-3.5">
              <p className="text-[13px] font-bold text-[#013626]">Spine, Folios &amp; Damage</p>
              <p className="mt-1 text-[12px] text-[#414944]">
                AI condition pre-screener detected clear tape on upper joint, 14 folded folios, and
                water wave marks on signatures 12–16.
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-[12px] bg-[#f7f3ea] p-4 ring-1 ring-[#e6e2d9]">
            <div>
              <p className="text-[13px] font-bold text-[#013626]">
                Historical Par vs Asking Price
              </p>
              <p className="mt-1 text-[12px] text-[#414944]">
                Market median in Cairo is 380–450 EGP for verified originals.
              </p>
            </div>
            <svg viewBox="0 0 240 80" className="my-3 w-full">
              <rect x="20" y="30" width="32" height="40" rx="4" fill="#d5d0c4" />
              <rect x="70" y="20" width="32" height="50" rx="4" fill="#1e4d3b" />
              <rect x="120" y="14" width="32" height="56" rx="4" fill="#013626" />
              <rect x="170" y="24" width="32" height="46" rx="4" fill="#fdbf40" />
            </svg>
            <p className="text-[11.5px] font-semibold text-[#013626]">
              Asking 420 EGP · Within Par Band (+4.5%)
            </p>
          </div>
        </div>
      </section>
    </AdminShell>
  );
}
