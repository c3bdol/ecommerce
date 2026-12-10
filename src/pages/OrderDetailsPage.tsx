import { assetUrl } from '../lib/asset';
import { Link, useParams } from 'react-router-dom';
import { AccountSubNav } from '../components/AccountSubNav';
import { StorefrontFooter } from '../components/StorefrontFooter';
import { StorefrontHeader } from '../components/StorefrontHeader';
import { useFasl } from '../context/FaslContext';

export function OrderDetailsPage() {
  const { id } = useParams();
  const { orders, user, showToast } = useFasl();
  const order = orders.find((o) => o.id.replace('#', '') === id);

  if (!order) {
    return (
      <div className="flex min-h-screen flex-col bg-[#f7f3ea]">
        <StorefrontHeader />
        <AccountSubNav />
        <main className="mx-auto flex w-full max-w-[1280px] flex-1 items-center justify-center px-4 py-16">
          <div className="max-w-md rounded-[16px] bg-white p-8 text-center shadow-xs ring-1 ring-[#e6e2d9]">
            <h1 className="font-editorial text-[24px] font-bold text-[#013626]">Order Not Found</h1>
            <p className="mt-2 text-[14px] text-[#414944]">
              We could not find an order matching reference &ldquo;{id}&rdquo;.
            </p>
            <Link
              to="/orders"
              className="mt-5 inline-flex rounded-[10px] bg-[#1e4d3b] px-5 py-2.5 text-[13.5px] font-semibold text-white"
            >
              Back to My Orders →
            </Link>
          </div>
        </main>
        <StorefrontFooter />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#f7f3ea]">
      <StorefrontHeader />
      <AccountSubNav />

      <main className="mx-auto w-full max-w-[1280px] flex-1 px-4 py-6 sm:px-8 lg:px-[40px]">
        {/* Top Action Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/orders"
              className="inline-flex items-center gap-1.5 rounded-[8px] bg-white px-3.5 py-2 text-[13px] font-semibold text-[#013626] ring-1 ring-[#e6e2d9] hover:bg-[#f7f3ea]"
            >
              <img src={assetUrl("/assets/figma/34c20.svg")} alt="" className="size-3.5" />
              <span>Back to My Orders</span>
            </Link>
            <span className="font-mono text-[14px] font-bold text-[#013626]">
              Ref #{order.id.replace('#', '')}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ffdea8] px-3 py-1 text-[12px] font-bold text-[#6f4e00]">
              <img src={assetUrl("/assets/figma/0791e.svg")} alt="" className="size-3.5" />
              {order.paymentMethod} · {order.status}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="flex items-center gap-2 rounded-[8px] bg-white px-3.5 py-2 ring-1 ring-[#e6e2d9]">
              <span className="text-[12px] text-[#717974]">Auth Handover OTP:</span>
              <span className="font-mono text-[15px] font-bold tracking-[2px] text-[#013626]">
                {order.otpCode || '8492'}
              </span>
            </div>
            <button
              type="button"
              onClick={() => showToast(`Printing consignment slip for ${order.id}`)}
              className="inline-flex items-center gap-1.5 rounded-[8px] bg-white px-3.5 py-2 text-[13px] font-semibold text-[#013626] ring-1 ring-[#e6e2d9]"
            >
              <img src={assetUrl("/assets/figma/57a0f.svg")} alt="" className="size-3.5" />
              <span>Print Consignment Slip</span>
            </button>
          </div>
        </div>

        {/* Hero Header Banner */}
        <section className="mt-5 flex flex-col justify-between gap-4 rounded-[16px] bg-white p-6 shadow-xs ring-1 ring-[#e6e2d9] sm:flex-row sm:items-center">
          <div>
            <p className="text-[11.5px] font-bold uppercase tracking-[0.8px] text-[#7c5800]">
              PEER-TO-PEER LOGISTICS NODE · MAADI REGIONAL HUB
            </p>
            <h1 className="font-editorial mt-1 text-[30px] font-bold text-[#013626]">
              Order Details &amp; Doorstep Tracking
            </h1>
            <p className="mt-0.5 text-[15px] font-semibold text-[#7c5800]">
              تتبع الشحنة والتفتيش المنزلي اللحظي
            </p>
          </div>

          <div className="flex items-center gap-3 rounded-[12px] bg-[#f7f3ea] px-4 py-3 ring-1 ring-[#e6e2d9]">
            <img src={assetUrl("/assets/figma/2ada5.svg")} alt="" className="size-8 shrink-0" />
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[14px] font-bold text-[#013626]">~14 Mins to Doorstep</span>
                <span className="rounded-full bg-[#bbeed5] px-2 py-0.5 text-[11px] font-bold text-[#013626]">
                  1.8 km
                </span>
              </div>
              <p className="text-[12px] text-[#414944]">Approaching Road 218 &amp; Grand Mall Area</p>
            </div>
          </div>
        </section>

        {/* Main 2-Column Content */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left 8 Columns: Timeline + Consigned Books + Covenant */}
          <div className="flex flex-col gap-6 lg:col-span-8">
            {/* Logistics & Custody Timeline */}
            <section className="overflow-hidden rounded-[16px] bg-white shadow-xs ring-1 ring-[#e6e2d9]">
              <div className="flex items-center justify-between bg-[#f7f3ea] px-6 py-4">
                <div className="flex items-center gap-2">
                  <img src={assetUrl("/assets/figma/afb34.svg")} alt="" className="size-5" />
                  <h2 className="font-editorial text-[19px] font-bold text-[#013626]">
                    Logistics &amp; Custody Timeline
                  </h2>
                </div>
                <span className="text-[12px] text-[#7c5800]">عمود التتبع اللوجستي الموحد</span>
              </div>

              <div className="flex flex-col gap-5 p-6">
                {/* Step 1 */}
                <div className="flex gap-4">
                  <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#013626]">
                    <img src={assetUrl("/assets/figma/59a43.svg")} alt="" className="size-4" />
                  </div>
                  <div className="flex-1 rounded-[12px] bg-[#fdf9f0] p-4 ring-1 ring-[#e6e2d9]">
                    <div className="flex flex-wrap justify-between gap-2">
                      <p className="font-bold text-[#013626]">Step 1: Order Placed &amp; Sellers Verified</p>
                      <span className="text-[12px] text-[#717974]">16 Feb 2025 · 14:32</span>
                    </div>
                    <p className="mt-1 text-[13px] text-[#414944]">
                      Dokki &amp; Nasr City campus contributors authenticated inventory condition and
                      packaged volumes with parchment guard-sheets.
                    </p>
                    <p className="mt-2 inline-flex items-center gap-1.5 rounded bg-[#f1eee5] px-2.5 py-1 text-[11.5px] font-medium text-[#013626]">
                      <img src={assetUrl("/assets/figma/28225.svg")} alt="" className="size-3" />
                      Physical check confirmed by Cairo Campus Scout
                    </p>
                  </div>
                </div>

                {/* Step 2 */}
                <div className="flex gap-4">
                  <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#013626]">
                    <img src={assetUrl("/assets/figma/59a43.svg")} alt="" className="size-4" />
                  </div>
                  <div className="flex-1 rounded-[12px] bg-[#fdf9f0] p-4 ring-1 ring-[#e6e2d9]">
                    <div className="flex flex-wrap justify-between gap-2">
                      <p className="font-bold text-[#013626]">Step 2: Consolidated at Cairo Regional Hub</p>
                      <span className="text-[12px] text-[#717974]">17 Feb 2025 · 09:15</span>
                    </div>
                    <p className="mt-1 text-[13px] text-[#414944]">
                      Parcels cross-docked at Maadi Regional Facility. Dual orders unified into
                      single protective canvas dispatch satchel.
                    </p>
                    <div className="mt-2 flex flex-wrap items-center gap-3 text-[11.5px]">
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#bbeed5] px-2.5 py-0.5 font-bold text-[#013626]">
                        <img src={assetUrl("/assets/figma/4c54c.svg")} alt="" className="size-3" />
                        Bag Seal #SL-7729-04
                      </span>
                      <span className="text-[#717974]">Weight Verified: 1.28 kg</span>
                    </div>
                  </div>
                </div>

                {/* Step 3 (Active) */}
                <div className="flex gap-4">
                  <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#fdbf40] ring-4 ring-[#fdbf40]/25">
                    <span className="size-2.5 rounded-full bg-[#013626]" />
                  </div>
                  <div className="flex-1 rounded-[12px] border-2 border-[#013626] bg-[#eefaf3]/40 p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="rounded bg-[#013626] px-2 py-0.5 text-[10.5px] font-bold text-[#fdbf40]">
                          IN MOTION
                        </span>
                        <p className="font-bold text-[#013626]">
                          Out for Doorstep Delivery &amp; Inspection
                        </p>
                      </div>
                      <span className="text-[12px] font-semibold text-[#013626]">18 Feb · 10:45</span>
                    </div>
                    <p className="mt-1.5 text-[13px] text-[#414944]">
                      {order.courierName} (Unit #440) is navigating toward Degla, Maadi. Books are
                      insulated in anti-humidity courier compartment.
                    </p>
                    <div className="mt-3 rounded-[8px] bg-white p-3">
                      <div className="flex justify-between text-[11.5px] font-semibold text-[#013626]">
                        <span>Hub Departure (Degla Sector)</span>
                        <span>82% Route Complete</span>
                        <span>Road 218 Arrival</span>
                      </div>
                      <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#e6e2d9]">
                        <div className="h-full w-[82%] rounded-full bg-gradient-to-r from-[#013626] to-[#fdbf40]" />
                      </div>
                      <div className="mt-2 flex justify-between text-[11px] text-[#717974]">
                        <span>▲ Next stop: Road 218 intersection</span>
                        <span className="font-bold text-[#013626]">ETA ~ 14 Minutes</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Step 4 */}
                <div className="flex gap-4 opacity-80">
                  <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#e6e2d9]">
                    <img src={assetUrl("/assets/figma/173cf.svg")} alt="" className="size-4" />
                  </div>
                  <div className="flex-1 rounded-[12px] bg-[#f7f3ea] p-4">
                    <div className="flex flex-wrap justify-between gap-2">
                      <p className="font-bold text-[#414944]">
                        Step 4: Doorstep Physical Inspection &amp; COD Settlement
                      </p>
                      <span className="text-[12px] text-[#717974]">Expected Today: 2:00 PM – 3:00 PM</span>
                    </div>
                    <p className="mt-1 text-[13px] text-[#414944]">
                      Mandatory 15-minute tactile examination window prior to payment. The courier
                      remains present as you review page margins and book jacket state.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Consigned Books for Inspection */}
            <section className="rounded-[16px] bg-white p-6 shadow-xs ring-1 ring-[#e6e2d9]">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.6px] text-[#7c5800]">
                    PRE-DELIVERY MANIFEST
                  </p>
                  <h2 className="font-editorial text-[20px] font-bold text-[#013626]">
                    Consigned Books for Inspection
                  </h2>
                </div>
                <span className="rounded-full bg-[#f7f3ea] px-3 py-1 text-[12px] font-bold text-[#013626]">
                  {order.items.length} Volumes
                </span>
              </div>

              <div className="mt-4 flex flex-col gap-4">
                {order.items.map((item, idx) => (
                  <div
                    key={item.title}
                    className="flex flex-col gap-4 rounded-[12px] bg-[#fdf9f0] p-4 ring-1 ring-[#e6e2d9] sm:flex-row"
                  >
                    <img
                      src={assetUrl(
                        item.coverImage ||
                          (idx === 0 ? '/assets/figma/44b04.png' : '/assets/figma/1881f.png')
                      )}
                      alt={item.title}
                      className="h-32 w-24 shrink-0 rounded-[8px] object-cover shadow-xs"
                    />
                    <div className="flex-1">
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <h3 className="font-editorial text-[17px] font-bold text-[#013626]">
                            {item.title}
                          </h3>
                          <p className="text-[12.5px] text-[#414944]">
                            {item.author} · {item.publisher}
                          </p>
                        </div>
                        <span className="text-[17px] font-bold text-[#013626]">
                          {item.priceEgp}.00 EGP
                        </span>
                      </div>

                      <div className="mt-2 flex flex-wrap items-center gap-2 text-[11.5px]">
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#bbeed5] px-2.5 py-0.5 font-bold text-[#013626]">
                          <img src={assetUrl("/assets/figma/098e0.svg")} alt="" className="size-3" />
                          {item.conditionGrade}
                        </span>
                        <span className="text-[#414944]">Seller: {item.sellerName}</span>
                      </div>

                      <div className="mt-3 flex items-start gap-2 rounded-[8px] bg-white p-2.5 text-[12px] text-[#414944]">
                        <img src={assetUrl("/assets/figma/d96fa.svg")} alt="" className="mt-0.5 size-3.5 shrink-0" />
                        <p>
                          <strong className="text-[#013626]">Verified Intake Inspector Note:</strong>{' '}
                          Solid binding, crisp clean pages, no undocumented highlighting or missing
                          leaves.
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Doorstep Inspection Covenant */}
            <section className="rounded-[16px] bg-white p-6 shadow-xs ring-1 ring-[#e6e2d9]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <img src={assetUrl("/assets/figma/ffd63.svg")} alt="" className="size-5" />
                  <h2 className="font-editorial text-[19px] font-bold text-[#013626]">
                    Doorstep Inspection Covenant
                  </h2>
                </div>
                <span className="text-[12px] text-[#7c5800]">ميثاق الفحص والتفتيش المنزلي</span>
              </div>
              <p className="mt-1 text-[13px] text-[#414944]">
                Your 15-minute examination protocol before handing over cash to the courier.
              </p>

              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {[
                  {
                    num: '01',
                    title: 'Cover & Spine Integrity',
                    desc: 'Examine corners and spine glue under ambient light for unlisted tears or split cloth boards.',
                    tag: 'Tactile Check',
                    icon: assetUrl('/assets/figma/ee5f2.svg'),
                  },
                  {
                    num: '02',
                    title: 'Page Flip & Markings',
                    desc: 'Riffle through internal leaves to verify highlighter and pencil notations align with Grade ratings.',
                    tag: 'Margin Audit',
                    icon: assetUrl('/assets/figma/adf01.svg'),
                  },
                  {
                    num: '03',
                    title: 'ISBN & Edition Match',
                    desc: 'Match the back cover barcode or copyright leaf print number against listed catalog entry.',
                    tag: 'Catalog Match',
                    icon: assetUrl('/assets/figma/deae5.svg'),
                  },
                ].map((c) => (
                  <div key={c.num} className="rounded-[12px] bg-[#f7f3ea] p-4">
                    <p className="text-[18px] font-bold text-[#7c5800]">{c.num}</p>
                    <h3 className="mt-1 text-[14px] font-bold text-[#013626]">{c.title}</h3>
                    <p className="mt-1.5 text-[12px] leading-[18px] text-[#414944]">{c.desc}</p>
                    <p className="mt-3 inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-[#013626]">
                      <img src={assetUrl(c.icon)} alt="" className="size-3.5" />
                      {c.tag}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex items-center gap-3 rounded-[12px] bg-[rgba(187,238,213,0.4)] p-4 text-[13px] text-[#013626]">
                <img src={assetUrl("/assets/figma/49c84.svg")} alt="" className="size-5 shrink-0" />
                <div>
                  <p className="font-bold">Zero-Penalty Immediate Rejection</p>
                  <p className="text-[12.5px] text-[#414944]">
                    If any volume does not strictly match verified description notes, return it on
                    the spot with the courier for <strong>0.00 EGP penalty</strong>.
                  </p>
                </div>
              </div>
            </section>
          </div>

          {/* Right 4 Columns: Delivery Destination + Courier + COD Settlement */}
          <div className="flex flex-col gap-5 lg:col-span-4">
            <div className="rounded-[16px] bg-white p-5 shadow-xs ring-1 ring-[#e6e2d9]">
              <div className="flex items-center gap-2">
                <img src={assetUrl("/assets/figma/d2df5.svg")} alt="" className="size-4" />
                <h3 className="font-editorial text-[17px] font-bold text-[#013626]">
                  Delivery Destination
                </h3>
              </div>
              <div className="mt-3 rounded-[10px] bg-[#f7f3ea] p-3.5 text-[13px]">
                <div className="flex justify-between font-bold text-[#013626]">
                  <span>{order.buyerName}</span>
                  <span className="text-[11px] font-normal text-[#717974]">Apt / Flat</span>
                </div>
                <p className="mt-1 text-[#414944]">{user.streetAddress}, Cairo Governorate</p>
                <p className="mt-1 text-[12px] text-[#717974]">{user.phone}</p>
              </div>

              <div className="mt-4">
                <div className="flex items-center gap-1.5 text-[12px] font-bold text-[#013626]">
                  <img src={assetUrl("/assets/figma/e41d8.svg")} alt="" className="size-4" />
                  <span>FASL Courier Fleet</span>
                </div>
                <div className="mt-2.5 flex items-center gap-3">
                  <img
                    src={assetUrl("/assets/figma/e20dd.png")}
                    alt={order.courierName}
                    className="size-11 rounded-full object-cover ring-1 ring-[#e6e2d9]"
                  />
                  <div>
                    <p className="text-[14px] font-bold text-[#013626]">{order.courierName}</p>
                    <p className="text-[12px] text-[#717974]">
                      Unit {order.courierId} · <span className="text-[#7c5800] font-bold">★ 4.96</span>
                    </p>
                  </div>
                </div>

                <div className="mt-3 flex flex-col gap-2">
                  <button
                    type="button"
                    onClick={() => showToast(`Calling ${order.courierName}...`)}
                    className="flex h-[40px] items-center justify-center gap-2 rounded-[8px] bg-[#013626] text-[13px] font-semibold text-white"
                  >
                    <img src={assetUrl("/assets/figma/67b83.svg")} alt="" className="size-3.5" />
                    <span>Call Courier Directly</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => showToast(`Opening WhatsApp chat with ${order.courierName}`)}
                    className="flex h-[38px] items-center justify-center gap-2 rounded-[8px] bg-[#f7f3ea] text-[13px] font-semibold text-[#013626]"
                  >
                    <img src={assetUrl("/assets/figma/233ff.svg")} alt="" className="size-3.5" />
                    <span>WhatsApp Courier Chat</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      showToast(`Delivery issue logged for ${order.id}. Support will contact you shortly.`)
                    }
                    className="mt-1 inline-flex items-center justify-center gap-1.5 text-[12px] text-[#717974] hover:text-red-700"
                  >
                    <img src={assetUrl("/assets/figma/67b0b.svg")} alt="" className="size-3" />
                    <span>Report Delivery / Address Issue</span>
                  </button>
                </div>
              </div>
            </div>

            {/* COD Settlement */}
            <div className="rounded-[16px] bg-white p-5 shadow-xs ring-1 ring-[#e6e2d9]">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <img src={assetUrl("/assets/figma/731c4.svg")} alt="" className="size-4" />
                  <h3 className="font-editorial text-[17px] font-bold text-[#013626]">
                    COD Settlement
                  </h3>
                </div>
                <span className="text-[11.5px] font-semibold text-[#7c5800]">Egyptian Pounds</span>
              </div>

              <div className="mt-4 flex flex-col gap-2 text-[13px]">
                <div className="flex justify-between">
                  <span className="text-[#414944]">Items Subtotal ({order.items.length} Books)</span>
                  <span className="font-semibold">{order.subtotalEgp}.00 EGP</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#414944]">Consolidated Courier</span>
                  <span className="font-semibold">{order.courierFeeEgp}.00 EGP</span>
                </div>
                <div className="flex justify-between text-[#1e4d3b]">
                  <span>Campus Recirculation Incentive</span>
                  <span className="font-semibold">-{order.discountEgp}.00 EGP</span>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between rounded-[10px] bg-[#f7f3ea] p-3.5">
                <div>
                  <p className="text-[12px] font-bold text-[#013626]">TOTAL CASH DUE AT DOOR</p>
                  <p className="text-[11px] text-[#717974]">صافي المستحق للمندوب</p>
                </div>
                <p className="text-[24px] font-bold text-[#013626]">{order.totalEgp}.00 EGP</p>
              </div>

              <div className="mt-3 rounded-[8px] bg-[#fdf9f0] p-3 text-[12px]">
                <p className="text-[#414944]">Exact cash preferred, or Instant Transfer via InstaPay</p>
                <p className="mt-1 font-mono font-bold text-[#013626]">
                  fasl.courier@instapay
                </p>
              </div>

              <div className="mt-3 flex items-start gap-2.5 rounded-[10px] bg-[#f1eee5] p-3 text-[11.5px] text-[#414944]">
                <img src={assetUrl("/assets/figma/beaee.svg")} alt="" className="mt-0.5 size-4 shrink-0" />
                <p>
                  <strong className="text-[#013626]">72-Hour Discrepancy Warranty:</strong> Funds
                  remain held in platform escrow until full buyer approval.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-[14px] bg-[#eefaf3] p-4 ring-1 ring-[#bbeed5]">
              <img src={assetUrl("/assets/figma/c7790.svg")} alt="" className="size-7 shrink-0" />
              <div>
                <p className="text-[11.5px] font-bold uppercase text-[#013626]">
                  PAPER RECIRCULATION
                </p>
                <p className="text-[12.5px] text-[#414944]">
                  Saved 1.4 kg of timber pulp &amp; 840L water across Cairo campuses.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <StorefrontFooter />
    </div>
  );
}
