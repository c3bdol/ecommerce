import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AdminShell } from '../../components/AdminShell';
import { useFasl } from '../../context/FaslContext';
import { getSqlAnalytics } from '../../data/sqlSeed';

const VELOCITY_POINTS = [
  { day: 'Mon', orders: 142, gmv: '44,820 EGP', share: '16.4%', success: '97.9%' },
  { day: 'Tue', orders: 168, gmv: '52,980 EGP', share: '18.2%', success: '98.1%' },
  { day: 'Wed', orders: 185, gmv: '58,340 EGP', share: '20.1%', success: '98.4%' },
  { day: 'Thu', orders: 214, gmv: '67,490 EGP', share: '22.8%', success: '98.2%' },
  { day: 'Fri', orders: 196, gmv: '61,810 EGP', share: '21.0%', success: '98.5%' },
  { day: 'Sat', orders: 241, gmv: '76,010 EGP', share: '24.9%', success: '98.8%' },
  { day: 'Sun', orders: 229, gmv: '72,220 EGP', share: '23.5%', success: '98.6%' },
];

export function AdminDashboardPage() {
  const { orders, books, adminUsers, disputes, resetDatabaseToSeed, showToast } = useFasl();
  const sqlAnalytics = getSqlAnalytics();
  const [windowRange, setWindowRange] = useState('Last 30 Days (Cairo & Giza)');
  const [activePointIdx, setActivePointIdx] = useState(3);
  const [search, setSearch] = useState('');

  const activePoint = VELOCITY_POINTS[activePointIdx];

  return (
    <AdminShell searchValue={search} onSearchChange={setSearch}>
      {/* Top Operational Banner & Meta Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-[11.5px] font-bold uppercase tracking-[0.8px] text-[#7c5800]">
            FASL ADMIN · CAIRO OPERATIONS · LIVE TELEMETRY
          </p>
          <h1 className="font-editorial mt-1 text-[30px] font-bold text-[#013626]">
            Operations Command Dashboard
          </h1>
          <p className="mt-1 text-[13.5px] text-[#414944]">
            Real-time oversight across 5 metropolitan courier hubs, COD escrow custody, and 1:1
            barter liquidity.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <select
            value={windowRange}
            onChange={(e) => setWindowRange(e.target.value)}
            className="h-[40px] rounded-[8px] border border-[#e6e2d9] bg-white px-3 text-[13px] font-medium text-[#013626]"
          >
            <option>Last 30 Days (Cairo &amp; Giza)</option>
            <option>Last 7 Days (Active Cycle)</option>
            <option>Today Live Shift</option>
          </select>
          <button
            type="button"
            onClick={resetDatabaseToSeed}
            className="h-[40px] rounded-[8px] border border-[#e6e2d9] bg-white px-3.5 text-[13px] font-semibold text-[#013626] hover:bg-[#f7f3ea]"
          >
            Reset SQL Seed
          </button>
          <button
            type="button"
            onClick={() => showToast('Exported CSV telemetry snapshot')}
            className="h-[40px] rounded-[8px] bg-[#013626] px-4 text-[13px] font-semibold text-white hover:bg-[#1e4d3b]"
          >
            Export Report
          </button>
        </div>
      </div>

      {/* 4 Key Operational KPI Cards */}
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-[14px] bg-white p-5 shadow-xs ring-1 ring-[#e6e2d9]">
          <div className="flex items-center justify-between">
            <span className="text-[12.5px] font-semibold text-[#414944]">Active Readers</span>
            <span className="rounded-md bg-[#eefaf3] px-2 py-1 text-[11px] font-bold text-[#013626]">
              +8.3%
            </span>
          </div>
          <p className="mt-3 text-[28px] font-bold text-[#013626]">
            {(14280 + adminUsers.length).toLocaleString()}
          </p>
          <p className="mt-1 text-[12px] text-[#717974]">vs. 13,180 prior month window</p>
        </div>

        <div className="rounded-[14px] bg-white p-5 shadow-xs ring-1 ring-[#e6e2d9]">
          <div className="flex items-center justify-between">
            <span className="text-[12.5px] font-semibold text-[#414944]">Catalog Listings</span>
            <span className="rounded-md bg-[#f7f3ea] px-2 py-1 text-[11px] font-bold text-[#7c5800]">
              18 Disciplines
            </span>
          </div>
          <p className="mt-3 text-[28px] font-bold text-[#013626]">
            {(8450 + books.length).toLocaleString()}
          </p>
          <div className="mt-2 flex flex-wrap gap-2 text-[11px] text-[#414944]">
            <span>
              Active: <strong>6,890</strong>
            </span>
            <span>·</span>
            <span>
              Swap: <strong>920</strong>
            </span>
            <span>·</span>
            <span>
              Hold: <strong>640</strong>
            </span>
          </div>
        </div>

        <div className="rounded-[14px] bg-white p-5 shadow-xs ring-1 ring-[#e6e2d9]">
          <div className="flex items-center justify-between">
            <span className="text-[12.5px] font-semibold text-[#414944]">
              Orders &amp; Escrow Volume
            </span>
            <span className="rounded-md bg-[#bbeed5] px-2 py-1 text-[11px] font-bold text-[#013626]">
              98.2% Clear
            </span>
          </div>
          <p className="mt-3 text-[28px] font-bold text-[#013626]">433,670 EGP</p>
          <p className="mt-1 text-[12px] text-[#717974]">Gross merchandise volume this cycle</p>
        </div>

        <div className="rounded-[14px] bg-white p-5 shadow-xs ring-1 ring-[#e6e2d9]">
          <div className="flex items-center justify-between">
            <span className="text-[12.5px] font-semibold text-[#414944]">Trust &amp; Disputes</span>
            <span className="rounded-md bg-[#ffdea8] px-2 py-1 text-[11px] font-bold text-[#6f4e00]">
              {disputes.filter((d) => d.status !== 'Resolved').length} Open
            </span>
          </div>
          <p className="mt-3 text-[28px] font-bold text-[#013626]">4.2h</p>
          <p className="mt-1 text-[12px] text-[#717974]">Resolution SLA avg response</p>
        </div>
      </div>

      {/* Main Analytics & Operational Bento */}
      <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-12">
        {/* Left 8 Cols */}
        <div className="flex flex-col gap-6 xl:col-span-8">
          {/* Recirculation Velocity Chart */}
          <section className="rounded-[16px] bg-white p-6 shadow-xs ring-1 ring-[#e6e2d9]">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-editorial text-[19px] font-bold text-[#013626]">
                  Recirculation Velocity &amp; COD GMV
                </h2>
                <p className="text-[12px] text-[#717974]">
                  Click any day node to inspect hub volume &amp; doorstep inspection pass rate
                </p>
              </div>
              <div className="rounded-[10px] bg-[#013626] px-3.5 py-2 text-right text-white">
                <p className="text-[11px] text-[#8cbda6]">{activePoint.day} Snapshot</p>
                <p className="text-[14px] font-bold">
                  315.40 EGP avg · {activePoint.share} of GMV · {activePoint.success} Success
                </p>
              </div>
            </div>

            <div className="mt-5">
              <svg viewBox="0 0 640 190" className="w-full overflow-visible">
                <defs>
                  <linearGradient id="faslArea" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#1e4d3b" stopOpacity="0.25" />
                    <stop offset="100%" stopColor="#1e4d3b" stopOpacity="0.02" />
                  </linearGradient>
                </defs>
                {[30, 75, 120, 165].map((y) => (
                  <line
                    key={y}
                    x1="36"
                    y1={y}
                    x2="620"
                    y2={y}
                    stroke="#e6e2d9"
                    strokeDasharray="4 4"
                  />
                ))}
                <path
                  d="M 55 125 L 145 108 L 235 95 L 325 68 L 415 84 L 505 42 L 595 54 L 595 165 L 55 165 Z"
                  fill="url(#faslArea)"
                />
                <path
                  d="M 55 125 L 145 108 L 235 95 L 325 68 L 415 84 L 505 42 L 595 54"
                  fill="none"
                  stroke="#013626"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {VELOCITY_POINTS.map((pt, i) => {
                  const cx = 55 + i * 90;
                  const ys = [125, 108, 95, 68, 84, 42, 54];
                  const cy = ys[i];
                  const selected = i === activePointIdx;
                  return (
                    <g
                      key={pt.day}
                      className="cursor-pointer"
                      onClick={() => setActivePointIdx(i)}
                    >
                      <circle
                        cx={cx}
                        cy={cy}
                        r={selected ? 8 : 5}
                        fill={selected ? '#fdbf40' : '#013626'}
                        stroke="#ffffff"
                        strokeWidth="2.5"
                      />
                      <text
                        x={cx}
                        y="184"
                        textAnchor="middle"
                        className="fill-[#717974] text-[11px] font-medium"
                      >
                        {pt.day}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </section>

          {/* Real-Time Consignment Ledger Table */}
          <section className="rounded-[16px] bg-white p-6 shadow-xs ring-1 ring-[#e6e2d9]">
            <div className="flex items-center justify-between">
              <h2 className="font-editorial text-[19px] font-bold text-[#013626]">
                Real-Time Consignment Ledger
              </h2>
              <Link to="/admin/orders" className="text-[12.5px] font-semibold text-[#1e4d3b] hover:underline">
                View All Orders →
              </Link>
            </div>

            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-[13px]">
                <thead>
                  <tr className="border-b border-[#e6e2d9] text-[11px] font-bold uppercase text-[#717974]">
                    <th className="py-2.5 pr-3">Order / Protocol</th>
                    <th className="py-2.5 pr-3">Reader</th>
                    <th className="py-2.5 pr-3">Dispatch Node</th>
                    <th className="py-2.5 pr-3">Amount</th>
                    <th className="py-2.5">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e6e2d9]/60">
                  {[
                    {
                      id: orders[0]?.id || '#FSL-ORD-9042',
                      proto: 'COD Escrow',
                      buyer: 'Mohamed Ibrahim',
                      node: 'Zone 4B Courier Pick',
                      amount: '459.00 EGP',
                      status: 'In Transit',
                      badge: 'bg-[#bbeed5] text-[#013626]',
                    },
                    {
                      id: '#EXC-7721',
                      proto: '1:1 Swap Exchange',
                      buyer: 'Sarah M. ↔ Mohamed I.',
                      node: 'Direct Locker #12',
                      amount: '0.00 EGP Fee',
                      status: 'Pending Mutual Check',
                      badge: 'bg-[#ffdea8] text-[#6f4e00]',
                    },
                    {
                      id: '#FSL-ORD-9038',
                      proto: 'Direct COD',
                      buyer: 'Kareem Adel',
                      node: 'Van Delivery #08',
                      amount: '550.00 EGP',
                      status: '72h Escrow Hold',
                      badge: 'bg-[#ece8df] text-[#013626]',
                    },
                    {
                      id: '#FSL-ORD-9035',
                      proto: 'Dispute Flagged',
                      buyer: 'Nourhan Samir',
                      node: 'Held for QA Inspection',
                      amount: '890.00 EGP',
                      status: 'Escrow Locked',
                      badge: 'bg-red-100 text-red-700',
                    },
                  ].map((row) => (
                    <tr key={row.id} className="hover:bg-[#fdf9f0]">
                      <td className="py-3 pr-3">
                        <p className="font-mono font-bold text-[#013626]">{row.id}</p>
                        <p className="text-[11px] text-[#717974]">{row.proto}</p>
                      </td>
                      <td className="py-3 pr-3 font-medium text-[#1c1c16]">{row.buyer}</td>
                      <td className="py-3 pr-3 text-[#414944]">{row.node}</td>
                      <td className="py-3 pr-3 font-bold text-[#013626]">{row.amount}</td>
                      <td className="py-3">
                        <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${row.badge}`}>
                          {row.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>

        {/* Right 4 Cols: Escrow & Metropolitan Capacity + Audit Event Feed */}
        <div className="flex flex-col gap-6 xl:col-span-4">
          <section className="rounded-[16px] bg-white p-5 shadow-xs ring-1 ring-[#e6e2d9]">
            <h3 className="font-editorial text-[17px] font-bold text-[#013626]">
              Escrow Integrity &amp; Hub Capacity
            </h3>
            <div className="mt-3 rounded-[12px] bg-[#013626] p-4 text-white">
              <p className="text-[11px] font-bold uppercase text-[#8cbda6]">
                CASH IN TRANSIT ESCROW LOCKBOX
              </p>
              <p className="mt-1 text-[26px] font-bold">48,920 EGP</p>
              <p className="text-[11.5px] text-[#d5e5dc]">
                Auto-releases after 72h buyer inspection clearance
              </p>
            </div>

            <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.5px] text-[#717974]">
              METROPOLITAN SORTING CAPACITIES
            </p>
            <div className="mt-2.5 flex flex-col gap-3 text-[12.5px]">
              {[
                { name: 'Maadi Central Sorting Depot', pct: 84 },
                { name: 'Dokki & Cairo Univ Gate', pct: 71 },
                { name: 'Nasr City & Abbasiya Node', pct: 63 },
                { name: 'Zamalek & New Cairo Lockers', pct: 48 },
              ].map((hub) => (
                <div key={hub.name}>
                  <div className="flex justify-between font-medium text-[#013626]">
                    <span>{hub.name}</span>
                    <span>{hub.pct}%</span>
                  </div>
                  <div className="mt-1 h-2 w-full rounded-full bg-[#ece8df]">
                    <div
                      className="h-full rounded-full bg-[#1e4d3b]"
                      style={{ width: `${hub.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-[16px] bg-white p-5 shadow-xs ring-1 ring-[#e6e2d9]">
            <h3 className="font-editorial text-[17px] font-bold text-[#013626]">
              SQL Database Insights (FASL_Database_SQL.sql)
            </h3>
            <p className="mt-0.5 text-[12px] text-[#717974]">
              Paid Revenue (v_monthly_revenue):{' '}
              <strong className="text-[#013626]">{sqlAnalytics.totalPaidRevenue} EGP</strong> across{' '}
              {sqlAnalytics.totalPaidOrders} paid orders
            </p>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-[10px] bg-[#f7f3ea] p-3">
                <p className="text-[11px] font-bold uppercase tracking-[0.5px] text-[#7c5800]">
                  Q1 · Top Selling Books
                </p>
                <ul className="mt-2 flex flex-col gap-1 text-[12px] text-[#013626]">
                  {sqlAnalytics.topSellingBooks.map((item) => (
                    <li key={item.title} className="flex justify-between">
                      <span className="truncate pr-2">{item.title}</span>
                      <span className="font-bold">{item.salesEgp} EGP</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-[10px] bg-[#fdf4df] p-3">
                <p className="text-[11px] font-bold uppercase tracking-[0.5px] text-[#6f4e00]">
                  Q4 · Low Stock (&le; 2 Copies)
                </p>
                <ul className="mt-2 flex flex-col gap-1 text-[12px] text-[#013626]">
                  {sqlAnalytics.lowStockBooks.map((item) => (
                    <li key={item.product_id} className="flex justify-between">
                      <span className="truncate pr-2">{item.title}</span>
                      <span className="font-bold">{item.stock_quantity} left</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          <section className="rounded-[16px] bg-white p-5 shadow-xs ring-1 ring-[#e6e2d9]">
            <h3 className="font-editorial text-[17px] font-bold text-[#013626]">
              Real-Time System Audit Feed
            </h3>
            <div className="mt-4 flex flex-col gap-3 text-[12.5px]">
              {[
                {
                  tag: '#EXC-7721',
                  text: 'Sarah M. initiated 1:1 swap lock for Clean Architecture ↔ Pragmatic Programmer.',
                  tone: 'border-[#fdbf40]',
                },
                {
                  tag: 'LISTING',
                  text: '@ahmed_t published "Clean Code (English Paperback)" priced at 290 EGP.',
                  tone: 'border-[#1e4d3b]',
                },
                {
                  tag: 'COURIER',
                  text: 'Capt. Tamer H. (#CR-772) confirmed delivery scan of 8 books at Maadi Central Node.',
                  tone: 'border-[#013626]',
                },
                {
                  tag: 'DISPUTE',
                  text: 'Condition Grade Mismatch reported by buyer. Escrow lock placed on 280.00 EGP payout.',
                  tone: 'border-red-500',
                },
              ].map((ev) => (
                <div
                  key={ev.text}
                  className={`rounded-r-[8px] border-l-4 ${ev.tone} bg-[#fdf9f0] p-3`}
                >
                  <span className="font-mono text-[10.5px] font-bold text-[#7c5800]">{ev.tag}</span>
                  <p className="mt-0.5 text-[#414944]">{ev.text}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </AdminShell>
  );
}
