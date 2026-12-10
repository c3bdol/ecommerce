import { assetUrl } from '../lib/asset';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AccountSubNav } from '../components/AccountSubNav';
import { BookCoverArt } from '../components/BookCoverArt';
import { StorefrontFooter } from '../components/StorefrontFooter';
import { StorefrontHeader } from '../components/StorefrontHeader';
import { useFasl } from '../context/FaslContext';
import { getT } from '../i18n/translations';

export function MyOrdersPage() {
  const { orders, user, language, showToast } = useFasl();
  const t = getT(language);
  const [filter, setFilter] = useState<'All' | 'Active' | 'Delivered'>('All');

  const userOrders = user.isSignedIn
    ? orders.filter((o) => o.buyerName.toLowerCase() === user.name.toLowerCase())
    : [];

  const filtered = userOrders.filter((o) => {
    if (filter === 'Active') return o.status === 'In Transit' || o.status === 'Pending Pickup';
    if (filter === 'Delivered') return o.status === 'Delivered & Settled';
    return true;
  });

  const cumulativeSpend = userOrders.reduce((s, o) => s + o.totalEgp, 0);

  return (
    <div className="flex min-h-screen flex-col bg-[#f7f3ea]">
      <StorefrontHeader />
      <AccountSubNav />

      <main className="mx-auto w-full max-w-[1280px] flex-1 px-4 py-7 sm:px-8 lg:px-[40px]">
        {/* Header Card */}
        <section className="flex flex-col justify-between gap-5 rounded-[16px] bg-white p-6 shadow-xs ring-1 ring-[#e6e2d9] sm:flex-row sm:items-center">
          <div>
            <p className="text-[11.5px] font-bold uppercase tracking-[0.8px] text-[#7c5800]">
              ACCOUNT LEDGER // PURCHASES
            </p>
            <h1 className="font-editorial mt-1 text-[30px] font-bold text-[#013626]">
              {t.myOrdersTitle}
            </h1>
            <p className="mt-1 text-[13.5px] text-[#414944]">
              Track door-to-door deliveries, coordinate cash-on-delivery inspection checkpoints, and
              access archival purchase receipts across Greater Cairo.
            </p>
          </div>

          <div className="shrink-0 rounded-[12px] bg-[#f7f3ea] px-5 py-3.5 text-right">
            <p className="text-[11px] font-bold uppercase tracking-[0.6px] text-[#717974]">
              CUMULATIVE EXPENDITURE
            </p>
            <p className="mt-1 text-[24px] font-bold text-[#013626]">
              {cumulativeSpend}.00 <span className="text-[13px]">EGP</span>
            </p>
            <p className="mt-0.5 inline-flex items-center gap-1 text-[11.5px] text-[#414944]">
              <img src={assetUrl("/assets/figma/102a5.svg")} alt="" className="size-3" />
              <span>{userOrders.length} Orders Placed</span>
            </p>
          </div>
        </section>

        {/* Filter Tabs */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'All', label: `All (${userOrders.length})` },
              {
                id: 'Active',
                label: `Active / In Transit (${
                  userOrders.filter((o) => o.status === 'In Transit' || o.status === 'Pending Pickup').length
                })`,
              },
              {
                id: 'Delivered',
                label: `Delivered & Settled (${
                  userOrders.filter((o) => o.status === 'Delivered & Settled').length
                })`,
              },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setFilter(t.id as typeof filter)}
                className={`rounded-full px-4 py-1.5 text-[13px] font-semibold ${
                  filter === t.id
                    ? 'bg-[#013626] text-white'
                    : 'bg-white text-[#414944] ring-1 ring-[#e6e2d9]'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Orders List */}
        <div className="mt-5 flex flex-col gap-5">
          {filtered.map((order) => {
            const cleanId = order.id.replace('#', '');
            const inTransit = order.status === 'In Transit';

            return (
              <section
                key={order.id}
                className="rounded-[16px] bg-white p-6 shadow-xs ring-1 ring-[#e6e2d9]"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e6e2d9] pb-4">
                  <div className="flex flex-wrap items-center gap-3 text-[13px]">
                    <span className="text-[11px] font-bold uppercase text-[#717974]">ORDER CODE</span>
                    <span className="font-mono text-[15px] font-bold text-[#013626]">
                      {order.id}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[#717974]">
                      <img src={assetUrl("/assets/figma/841c8.svg")} alt="" className="size-3.5" />
                      Placed {order.placedAt}
                    </span>
                  </div>

                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[12px] font-bold ${
                      inTransit
                        ? 'bg-[#bbeed5] text-[#013626]'
                        : 'bg-[#ece8df] text-[#414944]'
                    }`}
                  >
                    <img
                      src={inTransit ? assetUrl('/assets/figma/6f856.svg') : assetUrl('/assets/figma/19974.svg')}
                      alt=""
                      className="size-3.5"
                    />
                    {inTransit ? 'In Transit // Courier Assigned' : order.status}
                  </span>
                </div>

                {inTransit ? (
                  <>
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-[12px] bg-[#f7f3ea] p-4">
                      <div className="flex items-center gap-3">
                        <img src={assetUrl("/assets/figma/3a9cd.svg")} alt="" className="size-8 shrink-0" />
                        <div>
                          <p className="text-[13px] font-bold text-[#013626]">
                            Estimated Doorstep Inspection Checkpoint
                          </p>
                          <p className="text-[12.5px] text-[#414944]">{order.etaText}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-[13px] font-bold text-[#013626]">
                          {order.courierName} ({order.courierId})
                        </p>
                        <p className="text-[11.5px] text-[#717974]">{order.hub}</p>
                      </div>
                    </div>

                    <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12">
                      <div className="flex flex-col gap-3 lg:col-span-7">
                        <div className="flex items-center justify-between text-[11.5px] font-bold uppercase text-[#717974]">
                          <span>PACKAGE CONTENTS ({order.items.length} VOLUMES)</span>
                          <span className="text-[#1e4d3b]">✓ Verified Handover</span>
                        </div>
                        {order.items.map((item) => (
                          <div
                            key={item.title}
                            className="flex items-center justify-between gap-3 rounded-[10px] bg-[#fdf9f0] p-3 ring-1 ring-[#e6e2d9]"
                          >
                            <div className="flex items-center gap-3">
                              <BookCoverArt
                                title={item.title}
                                arabicTitle={item.arabicTitle}
                                author={item.author}
                                coverStyle={item.coverStyle}
                                compact
                                className="h-16 w-12 shrink-0"
                              />
                              <div>
                                <p className="text-[14px] font-bold text-[#013626]">{item.title}</p>
                                <p className="text-[12px] text-[#717974]">
                                  {item.author} · {item.publisher}
                                </p>
                                <span className="mt-1 inline-block rounded-full bg-[#bbeed5] px-2 py-0.5 text-[10.5px] font-bold text-[#013626]">
                                  {item.conditionGrade}
                                </span>
                              </div>
                            </div>
                            <span className="shrink-0 font-bold text-[#013626]">
                              {item.priceEgp}.00 EGP
                            </span>
                          </div>
                        ))}

                        {/* Progress Bar */}
                        <div className="mt-2 rounded-[10px] bg-[#f7f3ea] p-3.5">
                          <div className="flex justify-between text-[12px] font-semibold text-[#013626]">
                            <span>● Package Routed to Courier Vehicle</span>
                            <span>Stage {order.stage || 3} of 4</span>
                          </div>
                          <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#e6e2d9]">
                            <div className="h-full w-3/4 rounded-full bg-[#013626]" />
                          </div>
                          <div className="mt-2 flex justify-between text-[11px] text-[#717974]">
                            <span>Dokki &amp; Nasr City</span>
                            <span>Maadi Consolidation</span>
                            <span className="font-bold text-[#013626]">In Delivery Van</span>
                            <span>Doorstep Check</span>
                          </div>
                        </div>
                      </div>

                      {/* Settlement Summary */}
                      <div className="flex flex-col justify-between rounded-[12px] bg-[#f7f3ea] p-5 lg:col-span-5">
                        <div>
                          <div className="flex items-center justify-between">
                            <h3 className="font-editorial text-[17px] font-bold text-[#013626]">
                              Settlement Summary
                            </h3>
                            <span className="rounded-full bg-[#ffdea8] px-2.5 py-0.5 text-[11px] font-bold text-[#6f4e00]">
                              COD Escrow
                            </span>
                          </div>
                          <div className="mt-4 flex flex-col gap-2 text-[13px]">
                            <div className="flex justify-between">
                              <span className="text-[#414944]">Books Subtotal</span>
                              <span className="font-semibold">{order.subtotalEgp}.00 EGP</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-[#414944]">Consolidated Cairo Courier</span>
                              <span className="font-semibold">{order.courierFeeEgp}.00 EGP</span>
                            </div>
                            <div className="flex justify-between text-[#1e4d3b]">
                              <span>Student Discount (Ain Shams 10%)</span>
                              <span className="font-semibold">-{order.discountEgp}.00 EGP</span>
                            </div>
                          </div>
                          <div className="mt-4 flex items-baseline justify-between border-t border-[#e6e2d9] pt-3">
                            <span className="font-bold text-[#013626]">Total Due at Doorstep</span>
                            <span className="text-[22px] font-bold text-[#013626]">
                              {order.totalEgp}.00 EGP
                            </span>
                          </div>
                        </div>

                        <div className="mt-4 flex flex-col gap-2">
                          <Link
                            to={`/orders/${cleanId}`}
                            className="flex h-[42px] items-center justify-center gap-2 rounded-[8px] bg-[#013626] text-[13.5px] font-semibold text-white hover:bg-[#1e4d3b]"
                          >
                            <span>Track Order &amp; Inspection Timeline →</span>
                          </Link>
                          <button
                            type="button"
                            onClick={() => showToast(`Downloaded invoice PDF for ${order.id}`)}
                            className="inline-flex h-[38px] items-center justify-center gap-1.5 rounded-[8px] bg-white text-[13px] font-semibold text-[#013626] ring-1 ring-[#e6e2d9]"
                          >
                            <img src={assetUrl("/assets/figma/2026f.svg")} alt="" className="size-3.5" />
                            <span>View Receipt / Invoice</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="mt-4 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div className="flex items-center gap-3.5">
                      <BookCoverArt
                        title={order.items[0].title}
                        author={order.items[0].author}
                        coverStyle={order.items[0].coverStyle}
                        compact
                        className="h-16 w-12 shrink-0"
                      />
                      <div>
                        <p className="font-editorial text-[17px] font-bold text-[#013626]">
                          {order.items[0].title}
                        </p>
                        <p className="text-[12.5px] text-[#414944]">
                          {order.items[0].author} · {order.hub}
                        </p>
                        <span className="mt-1 inline-block rounded-full bg-[#bbeed5] px-2 py-0.5 text-[10.5px] font-bold text-[#013626]">
                          {order.items[0].conditionGrade}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <span className="mr-3 text-[18px] font-bold text-[#013626]">
                        {order.totalEgp}.00 EGP
                      </span>
                      <Link
                        to={`/orders/${cleanId}`}
                        className="rounded-[8px] bg-[#f7f3ea] px-3 py-1.5 text-[12.5px] font-semibold text-[#013626] ring-1 ring-[#e6e2d9]"
                      >
                        {t.orderDetailsBtn}
                      </Link>
                      <Link
                        to="/sell"
                        className="rounded-[8px] bg-[#fdbf40] px-3 py-1.5 text-[12.5px] font-bold text-[#5e4200]"
                      >
                        {t.relistExchangeBtn}
                      </Link>
                    </div>
                  </div>
                )}
              </section>
            );
          })}
        </div>

        {/* Doorstep Inspection Guarantee Footer Banner */}
        <section className="mt-8 flex flex-col items-start justify-between gap-4 rounded-[16px] bg-white p-6 shadow-xs ring-1 ring-[#e6e2d9] sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            <div className="flex size-12 shrink-0 items-center justify-center rounded-[12px] bg-[#013626]">
              <img src={assetUrl("/assets/figma/563e6.svg")} alt="" className="size-6" />
            </div>
            <div>
              <h3 className="font-editorial text-[18px] font-bold text-[#013626]">
                The FASL Doorstep Inspection Guarantee · ضمان الفحص عند الاستلام
              </h3>
              <p className="mt-1 text-[13px] text-[#414944]">
                Our courier waits 15 minutes at your door. Inspect binding, margins, and edition
                authenticity before paying COD or transferring via Instapay.
              </p>
            </div>
          </div>
          <div className="flex shrink-0 gap-3">
            <div className="rounded-[10px] bg-[#f7f3ea] px-4 py-2 text-center">
              <p className="text-[16px] font-bold text-[#013626]">15 min</p>
              <p className="text-[11px] text-[#717974]">Free Inspection</p>
            </div>
            <div className="rounded-[10px] bg-[#f7f3ea] px-4 py-2 text-center">
              <p className="text-[16px] font-bold text-[#013626]">72 hr</p>
              <p className="text-[11px] text-[#717974]">Escrow Shield</p>
            </div>
          </div>
        </section>
      </main>

      <StorefrontFooter />
    </div>
  );
}
