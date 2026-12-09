import { useState } from 'react';
import { AdminShell } from '../../components/AdminShell';
import { useFasl } from '../../context/FaslContext';

export function AdminOrdersPage() {
  const { orders, showToast } = useFasl();
  const [search, setSearch] = useState('');
  const [zoneFilter, setZoneFilter] = useState('All Transit Zones');
  const [statusTab, setStatusTab] = useState('All');

  const pipelineOrders = orders
    .map((o) => ({
      id: o.id,
      time: o.placedAt,
      buyer: o.buyerName,
      buyerScore: o.buyerScore || 'Verified Buyer',
      seller: o.items.map((it) => `${it.sellerName} (${it.hub})`).join(' · '),
      books: o.items.map((it) => it.title).join(', '),
      amount: `${o.totalEgp}.00 EGP`,
      payment: o.paymentMethod,
      logistics: `${o.courierName} (${o.courierId}) · ${o.hub}`,
      status:
        o.status === 'Delivered & Settled'
          ? 'Settled'
          : o.status === 'Pending Pickup'
          ? 'Pending Dispatch'
          : o.status,
      hub: o.hub,
    }))
    .filter((o) => {
      if (statusTab !== 'All' && o.status !== statusTab) return false;
      if (
        zoneFilter !== 'All Transit Zones' &&
        !o.hub.toLowerCase().includes(zoneFilter.toLowerCase())
      ) {
        return false;
      }
      if (
        search &&
        !o.id.toLowerCase().includes(search.toLowerCase()) &&
        !o.buyer.toLowerCase().includes(search.toLowerCase()) &&
        !o.books.toLowerCase().includes(search.toLowerCase())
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
            GREATER CAIRO LOGISTICS &amp; COD RECONCILIATION
          </p>
          <h1 className="font-editorial mt-1 text-[28px] font-bold text-[#013626] sm:text-[30px]">
            Orders Pipeline &amp; COD Escrow Settlement · متابعة الطلبات والتحصيل المالي
          </h1>
          <p className="mt-1 text-[13.5px] text-[#414944]">
            Monitor Cash on Delivery consignments, door-to-door courier dispatch, physical
            inspection status, and seller escrow payout reconciliation.
          </p>
        </div>

        <button
          type="button"
          onClick={() => showToast('Dispatched consolidated manifest batch #113')}
          className="shrink-0 rounded-[8px] bg-[#013626] px-4 py-2.5 text-[13px] font-semibold text-white"
        >
          Reconcile COD Batch
        </button>
      </div>

      {/* 4 Operational KPIs */}
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-[14px] bg-white p-5 shadow-xs ring-1 ring-[#e6e2d9]">
          <p className="text-[12px] font-semibold text-[#717974]">COD Vault Balance</p>
          <p className="mt-2 text-[26px] font-bold text-[#013626]">48,920 EGP</p>
          <p className="mt-1 text-[11.5px] text-[#1e4d3b]">Ready for 72h settlement release</p>
        </div>
        <div className="rounded-[14px] bg-white p-5 shadow-xs ring-1 ring-[#e6e2d9]">
          <p className="text-[12px] font-semibold text-[#717974]">Active Courier Custody</p>
          <p className="mt-2 text-[26px] font-bold text-[#013626]">42 Parcels</p>
          <p className="mt-1 text-[11.5px] text-[#414944]">
            Under courier custody pending delivery inspection
          </p>
        </div>
        <div className="rounded-[14px] bg-white p-5 shadow-xs ring-1 ring-[#e6e2d9]">
          <p className="text-[12px] font-semibold text-[#717974]">Avg Unboxing Window</p>
          <p className="mt-2 text-[26px] font-bold text-[#013626]">8.4 Mins</p>
          <p className="mt-1 text-[11.5px] text-[#414944]">
            Mandatory unhurried buyer unboxing protocol
          </p>
        </div>
        <div className="rounded-[14px] bg-white p-5 shadow-xs ring-1 ring-[#e6e2d9]">
          <p className="text-[12px] font-semibold text-[#717974]">Doorstep Return Rate</p>
          <p className="mt-2 text-[26px] font-bold text-[#013626]">1.8%</p>
          <p className="mt-1 text-[11.5px] text-[#414944]">
            Target tolerance &lt; 3.0% · 7 returns this week
          </p>
        </div>
      </div>

      {/* Tabs & Filters */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {['All', 'In Transit', 'Pending Dispatch', 'Escrow Hold', 'Disputed', 'Settled'].map(
            (t) => (
              <button
                key={t}
                type="button"
                onClick={() => setStatusTab(t)}
                className={`rounded-full px-3.5 py-1.5 text-[12.5px] font-semibold ${
                  statusTab === t
                    ? 'bg-[#013626] text-white'
                    : 'bg-white text-[#414944] ring-1 ring-[#e6e2d9]'
                }`}
              >
                {t}
              </button>
            )
          )}
        </div>

        <select
          value={zoneFilter}
          onChange={(e) => setZoneFilter(e.target.value)}
          className="h-[38px] rounded-[8px] border border-[#e6e2d9] bg-white px-3 text-[12.5px]"
        >
          <option>All Transit Zones (Greater Cairo &amp; Alex)</option>
          <option>Maadi &amp; South Cairo</option>
          <option>Dokki &amp; Giza Hub</option>
          <option>Nasr City &amp; Heliopolis</option>
        </select>
      </div>

      {/* Consignment Transaction Ledger */}
      <div className="mt-5 overflow-x-auto rounded-[16px] bg-white shadow-xs ring-1 ring-[#e6e2d9]">
        <table className="w-full text-left text-[13px]">
          <thead className="border-b border-[#e6e2d9] bg-[#fdf9f0] text-[11px] font-bold uppercase text-[#717974]">
            <tr>
              <th className="px-4 py-3">Order ID</th>
              <th className="px-4 py-3">Buyer</th>
              <th className="px-4 py-3">Seller &amp; Hub</th>
              <th className="px-4 py-3">Consigned Books</th>
              <th className="px-4 py-3">COD / Escrow</th>
              <th className="px-4 py-3">Courier &amp; Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#e6e2d9]/70">
            {pipelineOrders.map((o) => (
              <tr key={o.id} className="hover:bg-[#fdf9f0]">
                <td className="px-4 py-3.5">
                  <p className="font-mono font-bold text-[#013626]">{o.id}</p>
                  <p className="text-[11px] text-[#717974]">{o.time}</p>
                </td>
                <td className="px-4 py-3.5">
                  <p className="font-semibold text-[#013626]">{o.buyer}</p>
                  <p className="text-[11px] text-[#717974]">{o.buyerScore}</p>
                </td>
                <td className="px-4 py-3.5 text-[12px] text-[#414944]">{o.seller}</td>
                <td className="px-4 py-3.5 text-[12px] text-[#1c1c16]">{o.books}</td>
                <td className="px-4 py-3.5">
                  <p className="font-bold text-[#013626]">{o.amount}</p>
                  <p className="text-[11px] text-[#717974]">{o.payment}</p>
                </td>
                <td className="px-4 py-3.5">
                  <span
                    className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                      o.status === 'Disputed'
                        ? 'bg-red-100 text-red-700'
                        : o.status === 'In Transit'
                        ? 'bg-[#bbeed5] text-[#013626]'
                        : o.status === 'Escrow Hold'
                        ? 'bg-[#ffdea8] text-[#6f4e00]'
                        : 'bg-[#ece8df] text-[#013626]'
                    }`}
                  >
                    {o.status}
                  </span>
                  <p className="mt-1 text-[11px] text-[#717974]">{o.logistics}</p>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Bottom Operational Context Grid */}
      <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
        <div className="rounded-[14px] bg-white p-5 shadow-xs ring-1 ring-[#e6e2d9]">
          <h3 className="font-editorial text-[16px] font-bold text-[#013626]">
            Hub Physical Flow Tracking
          </h3>
          <p className="mt-1 text-[12px] text-[#414944]">
            Real-time packet balance between sorting nodes and courier dispatch locks.
          </p>
          <p className="mt-3 text-[13px] font-bold text-[#013626]">
            Maadi Hub: 18 Inbound · 24 Outbound
          </p>
        </div>
        <div className="rounded-[14px] bg-white p-5 shadow-xs ring-1 ring-[#e6e2d9]">
          <h3 className="font-editorial text-[16px] font-bold text-[#013626]">
            Active Courier Fleet Radar
          </h3>
          <p className="mt-1 text-[12px] text-[#414944]">
            Doorstep inspection fidelity scores and GPS tracking coverage.
          </p>
          <p className="mt-3 text-[13px] font-bold text-[#1e4d3b]">
            14 Vans Online · Avg 4.94★ Fidelity
          </p>
        </div>
        <div className="rounded-[14px] bg-white p-5 shadow-xs ring-1 ring-[#e6e2d9]">
          <h3 className="font-editorial text-[16px] font-bold text-[#013626]">
            Settlement Velocity
          </h3>
          <p className="mt-1 text-[12px] text-[#414944]">
            Automatic payouts triggered via InstaPay IPN after 72h verification.
          </p>
          <p className="mt-3 text-[13px] font-bold text-[#7c5800]">
            Avg Payout Latency: 42 mins
          </p>
        </div>
      </div>
    </AdminShell>
  );
}
