import { assetUrl } from '../lib/asset';
import { Link, useNavigate } from 'react-router-dom';
import { BookCoverArt } from '../components/BookCoverArt';
import { StorefrontFooter } from '../components/StorefrontFooter';
import { StorefrontHeader } from '../components/StorefrontHeader';
import { useFasl } from '../context/FaslContext';
import { getT } from '../i18n/translations';

export function CartPage() {
  const navigate = useNavigate();
  const {
    cart,
    removeFromCart,
    toggleWishlist,
    wishlistIds,
    usePageCredits,
    setUsePageCredits,
    voucherApplied,
    setVoucherApplied,
    user,
    language,
  } = useFasl();
  const t = getT(language);

  const subtotal = cart.reduce((sum, item) => sum + item.book.priceEgp * item.quantity, 0);
  const courierFee = cart.length > 0 ? 45 : 0;
  const academicDiscount = voucherApplied ? Math.round(subtotal * 0.1) : 0;
  const creditDiscount = !voucherApplied && usePageCredits ? Math.min(40, user.pageCredits) : 0;
  const totalPayable = Math.max(0, subtotal + courierFee - academicDiscount - creditDiscount);

  return (
    <div className="flex min-h-screen flex-col bg-[#f7f3ea]">
      <StorefrontHeader />

      <main className="mx-auto w-full max-w-[1280px] flex-1 px-4 py-8 sm:px-8 lg:px-[40px]">
        {/* Header & Escrow Reservation Timer */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-[12px] font-bold uppercase tracking-[0.6px] text-[#7c5800]">
              سلة الشراء BAG REVIEW · Cairo &amp; Giza Inter-Hub Dispatch
            </p>
            <h1 className="font-editorial mt-1 text-[30px] font-bold text-[#013626]">
              {t.cartTitle} ({cart.length})
            </h1>
          </div>

          <div className="inline-flex items-center gap-3 rounded-[12px] bg-white px-4 py-2.5 shadow-xs ring-1 ring-[#e6e2d9]">
            <img src={assetUrl("/assets/figma/580bd.svg")} alt="" className="size-5" />
            <div>
              <p className="text-[11px] text-[#717974]">Escrow Hold Reservation</p>
              <p className="text-[14px] font-bold text-[#013626]">14:58 remaining</p>
            </div>
          </div>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-7 lg:grid-cols-12">
          {/* Left Column: Cart Items + Consolidation + Credits */}
          <div className="flex flex-col gap-5 lg:col-span-8">
            {cart.length === 0 ? (
              <div className="rounded-[16px] bg-white p-10 text-center shadow-xs ring-1 ring-[#e6e2d9]">
                <p className="font-editorial text-[20px] font-bold text-[#013626]">
                  {t.emptyCartTitle}
                </p>
                <p className="mt-2 text-[14px] text-[#414944]">{t.emptyCartDesc}</p>
                <Link
                  to="/browse"
                  className="mt-5 inline-flex rounded-[10px] bg-[#1e4d3b] px-6 py-2.5 text-[14px] font-semibold text-white"
                >
                  {t.browseCatalogBtn}
                </Link>
              </div>
            ) : (
              cart.map((item) => (
                <div
                  key={item.book.id}
                  className="rounded-[16px] bg-white p-5 shadow-xs ring-1 ring-[#e6e2d9]"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#e6e2d9]/70 pb-3 text-[12.5px]">
                    <div className="flex items-center gap-2 text-[#414944]">
                      <img src={assetUrl("/assets/figma/68c52.svg")} alt="" className="size-4" />
                      <span>
                        Seller: <strong className="text-[#013626]">{item.book.sellerName}</strong>
                      </span>
                      <span>·</span>
                      <img src={assetUrl("/assets/figma/958e8.svg")} alt="" className="size-3.5" />
                      <span>{item.book.hub}</span>
                    </div>
                    <span className="rounded-full bg-[#f7f3ea] px-2.5 py-0.5 text-[11.5px] font-semibold text-[#414944]">
                      {item.consignmentId}
                    </span>
                  </div>

                  <div className="mt-4 flex flex-col gap-4 sm:flex-row">
                    <Link to={`/books/${item.book.id}`} className="shrink-0">
                      <BookCoverArt
                        title={item.book.title}
                        arabicTitle={item.book.arabicTitle}
                        author={item.book.author}
                        badge={item.book.coverBadge}
                        coverStyle={item.book.coverStyle}
                        coverImage={item.book.coverImage}
                        compact
                        className="h-[118px] w-[90px]"
                      />
                    </Link>

                    <div className="flex flex-1 flex-col justify-between">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <Link
                            to={`/books/${item.book.id}`}
                            className="font-editorial text-[17px] font-bold text-[#013626] hover:underline"
                          >
                            {item.book.title}
                          </Link>
                          <p className="mt-0.5 text-[12.5px] text-[#717974]">
                            {item.book.language} Edition · {item.book.pages} pages · ISBN{' '}
                            {item.book.isbn}
                          </p>
                          <div className="mt-2 flex flex-wrap items-center gap-2">
                            <span className="inline-flex items-center gap-1 rounded-full bg-[#bbeed5]/70 px-2.5 py-0.5 text-[11.5px] font-semibold text-[#013626]">
                              <img src={assetUrl("/assets/figma/84e99.svg")} alt="" className="size-3" />
                              {item.book.conditionGrade}
                            </span>
                            <span className="inline-flex items-center gap-1 text-[12px] text-[#414944]">
                              <img src={assetUrl("/assets/figma/e2f0f.svg")} alt="" className="size-3.5" />
                              {item.book.conditionNote.slice(0, 52)}...
                            </span>
                          </div>
                        </div>

                        <p className="shrink-0 text-[20px] font-bold text-[#013626]">
                          {item.book.priceEgp} <span className="text-[12px] font-semibold">EGP</span>
                        </p>
                      </div>

                      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-2 text-[12.5px]">
                        <div className="flex items-center gap-4">
                          <button
                            type="button"
                            onClick={() => {
                              if (!wishlistIds.includes(item.book.id)) {
                                toggleWishlist(item.book.id);
                              }
                              removeFromCart(item.book.id);
                            }}
                            className="inline-flex items-center gap-1.5 text-[#414944] hover:text-[#013626]"
                          >
                            <img src={assetUrl("/assets/figma/2e657.svg")} alt="" className="size-3.5" />
                            <span>{t.moveToWishlist}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => removeFromCart(item.book.id)}
                            className="inline-flex items-center gap-1.5 text-red-700 hover:underline"
                          >
                            <img src={assetUrl("/assets/figma/581c9.svg")} alt="" className="size-3.5" />
                            <span>{t.remove}</span>
                          </button>
                        </div>

                        <span className="inline-flex items-center gap-1.5 font-medium text-[#1e4d3b]">
                          <img src={assetUrl("/assets/figma/53a22.svg")} alt="" className="size-3.5" />
                          {item.book.swapEligible ? 'Swap Eligible & Authentic' : 'Authenticity Guaranteed'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}

            {/* Consolidated Hub Dispatch Banner */}
            <div className="flex items-start gap-3.5 rounded-[14px] bg-[#f1eee5] p-5 shadow-xs">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#1e4d3b]">
                <img src={assetUrl("/assets/figma/a9063.svg")} alt="" className="size-5" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-editorial text-[16px] font-bold text-[#013626]">
                    Consolidated Hub Dispatch
                  </h3>
                  <span className="rounded-full bg-[#fdbf40] px-2.5 py-0.5 text-[11px] font-bold text-[#6f4e00]">
                    1 Flat Courier Fee
                  </span>
                </div>
                <p className="mt-1.5 text-[13px] leading-[20px] text-[#414944]">
                  Both books are picked up from independent sellers in Dokki Hub and Nasr City Hub,
                  thoroughly inspected by our curation team at the Maadi Central Sorting Depot, and
                  combined into a single tamper-evident book parcel.
                </p>
                <div className="mt-2.5 flex flex-wrap gap-4 text-[12px] font-semibold text-[#013626]">
                  <span className="inline-flex items-center gap-1.5">
                    <img src={assetUrl("/assets/figma/fd3b2.svg")} alt="" className="size-3.5" />
                    Central Quality Check
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <img src={assetUrl("/assets/figma/4f045.svg")} alt="" className="size-3.5" />
                    24–48h Doorstep Courier
                  </span>
                </div>
              </div>
            </div>

            {/* Academic Grant & Page Credits */}
            <div className="rounded-[16px] bg-white p-5 shadow-xs ring-1 ring-[#e6e2d9]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <img src={assetUrl("/assets/figma/53aac.svg")} alt="" className="size-5" />
                  <h3 className="font-editorial text-[17px] font-bold text-[#013626]">
                    Academic Grant &amp; Page Credits
                  </h3>
                </div>
                <span className="text-[12px] text-[#717974]">
                  {user.university} · Only 1 discount per order
                </span>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                <div
                  className={`rounded-[12px] p-4 transition ${
                    voucherApplied
                      ? 'bg-[#eefaf3] ring-2 ring-[#013626]'
                      : 'bg-[#f7f3ea]'
                  }`}
                >
                  <p className="text-[12px] font-medium text-[#717974]">Applied University Voucher</p>
                  <div className="mt-2 flex items-center justify-between rounded-[8px] bg-white px-3 py-2">
                    <div className="flex items-center gap-2">
                      <img src={assetUrl("/assets/figma/7b635.svg")} alt="" className="size-4" />
                      <span className="font-mono text-[13.5px] font-bold text-[#013626]">
                        CAMPUS2025
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setVoucherApplied(!voucherApplied)}
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                        voucherApplied
                          ? 'bg-[#013626] text-white'
                          : 'bg-[#bbeed5] text-[#013626]'
                      }`}
                    >
                      {voucherApplied ? '-10% Edu ✓' : 'Apply -10%'}
                    </button>
                  </div>
                  <p className="mt-2 text-[11.5px] text-[#414944]">
                    10% Academic Recirculation discount (cannot be combined with Page Credits).
                  </p>
                </div>

                <div
                  className={`rounded-[12px] p-4 transition ${
                    usePageCredits && !voucherApplied
                      ? 'bg-[#fdf4df] ring-2 ring-[#7c5800]'
                      : 'bg-[#f7f3ea]'
                  }`}
                >
                  <p className="text-[12px] font-medium text-[#717974]">Available Page Credits</p>
                  <div className="mt-2 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <img src={assetUrl("/assets/figma/beb8f.svg")} alt="" className="size-4" />
                      <span className="text-[16px] font-bold text-[#013626]">
                        {user.pageCredits} Credits
                      </span>
                    </div>
                    <button
                      type="button"
                      disabled={user.pageCredits <= 0}
                      onClick={() => setUsePageCredits(!usePageCredits)}
                      className={`inline-flex items-center gap-1.5 rounded-[8px] px-3 py-1.5 text-[12px] font-bold shadow-xs disabled:opacity-40 ${
                        usePageCredits && !voucherApplied
                          ? 'bg-[#013626] text-white'
                          : 'bg-[#fdbf40] text-[#5e4200]'
                      }`}
                    >
                      <img src={assetUrl("/assets/figma/dfa10.svg")} alt="" className="size-3.5" />
                      <span>
                        {user.pageCredits <= 0
                          ? '0 Credits'
                          : usePageCredits && !voucherApplied
                          ? '40 Credits Applied ✓'
                          : 'Use 40 Page Credits'}
                      </span>
                    </button>
                  </div>
                  <p className="mt-2 text-[11.5px] text-[#414944]">
                    Redeem credits towards this purchase (replaces University Voucher if selected).
                  </p>
                </div>
              </div>
            </div>

            {/* Bottom 3 Guarantees */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {[
                {
                  icon: assetUrl('/assets/figma/1d500.svg'),
                  title: '15-Min Inspection',
                  desc: 'Examine physical bindings at your doorstep before paying courier.',
                },
                {
                  icon: assetUrl('/assets/figma/11c6f.svg'),
                  title: 'Cash or Instapay',
                  desc: 'Pay with cash or zero-fee instant Instapay QR code upon arrival.',
                },
                {
                  icon: assetUrl('/assets/figma/2f64d.svg'),
                  title: '72-Hour Escrow',
                  desc: 'Seller funds held until buyer confirms edition completeness.',
                },
              ].map((g) => (
                <div key={g.title} className="rounded-[12px] bg-white p-4 shadow-xs ring-1 ring-[#e6e2d9]">
                  <div className="flex items-center gap-2 font-bold text-[#013626]">
                    <img src={assetUrl(g.icon)} alt="" className="size-4" />
                    <span className="text-[13.5px]">{g.title}</span>
                  </div>
                  <p className="mt-1 text-[12px] text-[#414944]">{g.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Order Summary */}
          <div className="flex flex-col gap-5 lg:col-span-4">
            <div className="rounded-[16px] bg-white p-6 shadow-xs ring-1 ring-[#e6e2d9]">
              <h2 className="font-editorial text-[22px] font-bold text-[#013626]">
                {t.orderSummary}
              </h2>
              <p className="text-[12px] text-[#717974]">Prices verified against condition index</p>

              <div className="mt-5 flex flex-col gap-3 border-b border-[#e6e2d9] pb-4 text-[14px]">
                <div className="flex justify-between">
                  <span className="text-[#414944]">
                    {t.subtotal} ({cart.length})
                  </span>
                  <span className="font-semibold text-[#013626]">{subtotal} EGP</span>
                </div>
                <div className="flex justify-between">
                  <span className="inline-flex items-center gap-1 text-[#414944]">
                    {t.courierFee}
                    <img src={assetUrl("/assets/figma/9cf04.svg")} alt="" className="size-3.5" />
                  </span>
                  <span className="font-semibold text-[#013626]">{courierFee} EGP</span>
                </div>
                {voucherApplied && (
                  <div className="flex justify-between text-[#1e4d3b]">
                    <span className="inline-flex items-center gap-1">
                      <img src={assetUrl("/assets/figma/00fb3.svg")} alt="" className="size-3.5" />
                      {t.universityDiscount}
                    </span>
                    <span className="font-semibold">-{academicDiscount} EGP</span>
                  </div>
                )}
                {!voucherApplied && usePageCredits && creditDiscount > 0 && (
                  <div className="flex justify-between text-[#7c5800]">
                    <span>{t.pageCreditsRedeemed}</span>
                    <span className="font-semibold">-{creditDiscount} EGP</span>
                  </div>
                )}
              </div>

              <div className="mt-4 flex items-baseline justify-between">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.5px] text-[#717974]">
                    {t.totalPayable}
                  </p>
                </div>
                <p className="text-[28px] font-bold text-[#013626]">
                  {totalPayable} <span className="text-[14px]">EGP</span>
                </p>
              </div>

              <div className="mt-4 flex items-center gap-2.5 rounded-[8px] bg-[#f7f3ea] p-3 text-[12.5px]">
                <img src={assetUrl("/assets/figma/4a1fb.svg")} alt="" className="size-4 shrink-0" />
                <div>
                  <p className="font-semibold text-[#013626]">{t.paymentAtDoorstep}</p>
                  <p className="text-[11.5px] text-[#414944]">{t.paymentAtDoorstepSub}</p>
                </div>
              </div>

              <button
                type="button"
                disabled={cart.length === 0}
                onClick={() => navigate('/checkout')}
                className="mt-4 flex h-[46px] w-full items-center justify-center gap-2 rounded-[10px] bg-[#013626] text-[15px] font-semibold text-white transition hover:bg-[#1e4d3b] disabled:opacity-50"
              >
                <span>{t.proceedCheckout}</span>
                <img src={assetUrl("/assets/figma/f033d.svg")} alt="" className="size-3.5" />
              </button>

              <Link
                to="/browse"
                className="mt-2.5 flex h-[42px] w-full items-center justify-center gap-2 rounded-[10px] bg-[#f7f3ea] text-[13.5px] font-semibold text-[#013626] hover:bg-[#ece8df]"
              >
                <img src={assetUrl("/assets/figma/fab17.svg")} alt="" className="size-3.5" />
                <span>{t.continueBrowsing}</span>
              </Link>

              <div className="mt-4 flex flex-col gap-2 rounded-[10px] bg-[#ece8df]/40 p-3 text-[11.5px] text-[#414944]">
                <div className="flex items-center gap-2">
                  <img src={assetUrl("/assets/figma/cbd3e.svg")} alt="" className="size-3.5 shrink-0" />
                  <span>No prepayment required. Inspect editions prior to payment.</span>
                </div>
                <div className="flex items-center gap-2">
                  <img src={assetUrl("/assets/figma/2608c.svg")} alt="" className="size-3.5 shrink-0" />
                  <span>Packaging made with 100% recycled Egyptian paper.</span>
                </div>
              </div>
            </div>

            {/* Courier Logistics Window */}
            <div className="rounded-[16px] bg-white p-5 shadow-xs ring-1 ring-[#e6e2d9]">
              <div className="flex items-center justify-between">
                <h3 className="text-[14.5px] font-bold text-[#013626]">Courier Logistics Window</h3>
                <span className="rounded-full bg-[#013626] px-2.5 py-0.5 text-[11px] font-semibold text-white">
                  On Schedule
                </span>
              </div>
              <p className="mt-2 text-[12.5px] text-[#414944]">
                Order in the next <strong>2 hrs 14 mins</strong> for tomorrow afternoon delivery to
                Dokki, Zamalek, Mohandessin, or Maadi.
              </p>
              <div className="mt-3 grid grid-cols-3 gap-1 border-t border-[#e6e2d9] pt-2.5 text-[11px] font-semibold">
                <span className="border-b-2 border-[#013626] pb-1 text-[#013626]">
                  1. Hub Consolidation
                </span>
                <span className="text-[#717974]">2. Maadi Inspection</span>
                <span className="text-[#717974]">3. Doorstep Arrival</span>
              </div>
            </div>
          </div>
        </div>
      </main>

      <StorefrontFooter />
    </div>
  );
}
