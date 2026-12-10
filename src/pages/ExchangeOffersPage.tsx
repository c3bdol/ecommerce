import { assetUrl } from '../lib/asset';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AccountSubNav } from '../components/AccountSubNav';
import { BookCoverArt } from '../components/BookCoverArt';
import { StorefrontFooter } from '../components/StorefrontFooter';
import { StorefrontHeader } from '../components/StorefrontHeader';
import { useFasl } from '../context/FaslContext';
import { getT } from '../i18n/translations';

export function ExchangeOffersPage() {
  const { books, exchangeOffers, updateExchangeStatus, language, showToast } = useFasl();
  const t = getT(language);
  const [direction, setDirection] = useState<'received' | 'sent'>('received');

  const receivedCount = exchangeOffers.filter((o) => o.direction === 'received').length;
  const sentCount = exchangeOffers.filter((o) => o.direction === 'sent').length;
  const filtered = exchangeOffers.filter((o) => o.direction === direction);

  return (
    <div className="flex min-h-screen flex-col bg-[#f7f3ea]">
      <StorefrontHeader />
      <AccountSubNav />

      <main className="mx-auto w-full max-w-[1280px] flex-1 px-4 py-7 sm:px-8 lg:px-[40px]">
        {/* Hero Banner */}
        <section className="flex flex-col justify-between gap-4 rounded-[16px] bg-white p-6 shadow-xs ring-1 ring-[#e6e2d9] sm:flex-row sm:items-center">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#bbeed5] px-3 py-1 text-[11.5px] font-bold text-[#013626]">
              <img src={assetUrl("/assets/figma/9b7cf.svg")} alt="" className="size-3.5" />
              Direct Peer Barter System · بروتوكول التبادل المباشر
            </span>
            <h1 className="font-editorial mt-2 text-[30px] font-bold text-[#013626]">
              {t.exchangesTitle}
            </h1>
            <p className="mt-1 text-[14px] text-[#414944]">
              Manage direct 1:1 book swaps with fellow Cairo bibliophiles. Zero commission,
              peer-verified condition, and doorstep courier handoff.
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-2.5">
            <Link
              to="/exchanges/new"
              className="inline-flex items-center gap-2 rounded-[10px] bg-[#013626] px-4 py-2.5 text-[13.5px] font-semibold text-white hover:bg-[#1e4d3b]"
            >
              <span>{t.proposeNewSwap}</span>
            </Link>
            <Link
              to="/browse"
              className="inline-flex items-center gap-2 rounded-[10px] bg-[#f7f3ea] px-4 py-2.5 text-[13.5px] font-semibold text-[#013626] ring-1 ring-[#e6e2d9]"
            >
              <img src={assetUrl("/assets/figma/fb749.svg")} alt="" className="size-4" />
              <span>Browse Exchange Pool</span>
            </Link>
          </div>
        </section>

        {/* Summary KPI Strip */}
        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="flex items-center justify-between rounded-[14px] bg-white p-5 shadow-xs ring-1 ring-[#e6e2d9]">
            <div>
              <p className="text-[11px] font-bold uppercase text-[#717974]">ACTIVE SWAP PIPELINES</p>
              <p className="mt-1 text-[24px] font-bold text-[#013626]">
                {exchangeOffers.filter((o) => o.status === 'Pending').length}{' '}
                <span className="text-[14px] font-normal text-[#414944]">swaps pending</span>
              </p>
            </div>
            <div className="flex size-12 items-center justify-center rounded-[12px] bg-[#bbeed5]">
              <img src={assetUrl("/assets/figma/729e1.svg")} alt="" className="size-6" />
            </div>
          </div>

          <div className="flex items-center justify-between rounded-[14px] bg-white p-5 shadow-xs ring-1 ring-[#e6e2d9]">
            <div>
              <p className="text-[11px] font-bold uppercase text-[#717974]">COMMISSION WAIVED</p>
              <p className="mt-1 text-[24px] font-bold text-[#013626]">
                100% <span className="text-[14px] font-normal text-[#414944]">0 EGP platform fee</span>
              </p>
            </div>
            <div className="flex size-12 items-center justify-center rounded-[12px] bg-[#a6f4bd]">
              <img src={assetUrl("/assets/figma/79a03.svg")} alt="" className="size-6" />
            </div>
          </div>

          <div className="flex items-center justify-between rounded-[14px] bg-white p-5 shadow-xs ring-1 ring-[#e6e2d9]">
            <div>
              <p className="text-[11px] font-bold uppercase text-[#717974]">CIRCULATING BARTER VALUE</p>
              <p className="mt-1 text-[24px] font-bold text-[#7c5800]">
                980 <span className="text-[14px] font-normal text-[#414944]">EGP</span>
              </p>
            </div>
            <div className="flex size-12 items-center justify-center rounded-[12px] bg-[#ffdea8]">
              <img src={assetUrl("/assets/figma/9b843.svg")} alt="" className="size-6" />
            </div>
          </div>
        </div>

        {/* Direction Tabs */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setDirection('received')}
              className={`rounded-full px-4 py-1.5 text-[13.5px] font-semibold ${
                direction === 'received'
                  ? 'bg-[#013626] text-white'
                  : 'bg-white text-[#414944] ring-1 ring-[#e6e2d9]'
              }`}
            >
              {t.receivedOffers} ({receivedCount})
            </button>
            <button
              type="button"
              onClick={() => setDirection('sent')}
              className={`rounded-full px-4 py-1.5 text-[13.5px] font-semibold ${
                direction === 'sent'
                  ? 'bg-[#013626] text-white'
                  : 'bg-white text-[#414944] ring-1 ring-[#e6e2d9]'
              }`}
            >
              {t.sentOffers} ({sentCount})
            </button>
          </div>
        </div>

        {/* Offer Cards */}
        <div className="mt-5 flex flex-col gap-5">
          {filtered.map((offer) => (
            <section
              key={offer.id}
              className="rounded-[16px] bg-white p-6 shadow-xs ring-1 ring-[#e6e2d9]"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e6e2d9] pb-4">
                <div className="flex flex-wrap items-center gap-3 text-[13px]">
                  <span className="font-mono text-[15px] font-bold text-[#013626]">
                    Offer {offer.id}
                  </span>
                  <span className="text-[#717974]">· {offer.createdAgo}</span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                      offer.status === 'Accepted'
                        ? 'bg-[#bbeed5] text-[#013626]'
                        : offer.status === 'Declined' || offer.status === 'Cancelled'
                        ? 'bg-red-100 text-red-700'
                        : 'bg-[#ece8df] text-[#013626]'
                    }`}
                  >
                    {offer.status}
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ffdea8] px-3 py-1 text-[12px] font-bold text-[#6f4e00]">
                  <img src={assetUrl("/assets/figma/cc6ff.svg")} alt="" className="size-3.5" />
                  {offer.expiresIn}
                </span>
              </div>

              {/* Peer Header */}
              <div className="mt-4 flex flex-col justify-between gap-4 rounded-[12px] bg-[#fdf9f0] p-4 sm:flex-row sm:items-center">
                <div className="flex items-center gap-3">
                  <div
                    className="flex size-11 items-center justify-center rounded-full text-[18px] font-bold text-[#013626]"
                    style={{ backgroundColor: offer.peerAvatarBg }}
                  >
                    {offer.peerInitials}
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-bold text-[#013626]">{offer.peerName}</span>
                      <span className="text-[12px] text-[#717974]">{offer.peerHandle}</span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#a6f4bd] px-2 py-0.5 text-[11px] font-bold text-[#013626]">
                        <img src={assetUrl("/assets/figma/feefc.svg")} alt="" className="size-3" />
                        Verified Student
                      </span>
                    </div>
                    <p className="text-[12px] text-[#414944]">
                      {offer.peerFaculty} · <strong>{offer.peerTrustScore}</strong>
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 rounded-[10px] bg-white px-3.5 py-2 text-[12px] text-[#414944] shadow-xs">
                  <img src={assetUrl("/assets/figma/5fe59.svg")} alt="" className="size-4 shrink-0" />
                  <span>
                    <strong>Preference:</strong> {offer.preference}
                  </span>
                </div>
              </div>

              {/* 1:1 Swap Comparison */}
              <div className="mt-5 grid grid-cols-1 items-center gap-4 lg:grid-cols-11">
                <div className="rounded-[12px] bg-[#f7f3ea] p-4 lg:col-span-5">
                  <div className="flex items-center justify-between text-[11px] font-bold uppercase">
                    <span className="text-[#7c5800]">↑ YOUR ITEM TO RELEASE</span>
                    <span className="rounded-full bg-[#ffdea8] px-2 py-0.5 text-[#6f4e00]">
                      Inventory Locked
                    </span>
                  </div>
                  <div className="mt-3 flex gap-3.5">
                    <BookCoverArt
                      title={offer.yourBook.title}
                      author={offer.yourBook.author}
                      coverStyle={offer.yourBook.coverStyle}
                      compact
                      className="h-28 w-20 shrink-0"
                    />
                    <div className="flex flex-1 flex-col justify-between">
                      <div>
                        <h3 className="font-editorial text-[16px] font-bold text-[#013626]">
                          {offer.yourBook.title}
                        </h3>
                        <p className="text-[12.5px] text-[#414944]">{offer.yourBook.author}</p>
                        <span className="mt-1.5 inline-block rounded-full bg-[#bbeed5] px-2 py-0.5 text-[11px] font-bold text-[#013626]">
                          {offer.yourBook.grade}
                        </span>
                      </div>
                      <p className="text-[13px] font-bold text-[#013626]">
                        Reference Value: ~{offer.yourBook.valueEgp} EGP
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col items-center justify-center gap-1.5 text-center lg:col-span-1">
                  <div className="flex size-10 items-center justify-center rounded-full bg-[#013626] text-white">
                    ⇄
                  </div>
                  <span className="text-[11px] font-bold text-[#013626]">1:1 Swap</span>
                  <span className="text-[10.5px] text-[#717974]">{offer.deltaLabel}</span>
                </div>

                <div className="rounded-[12px] bg-[#f7f3ea] p-4 lg:col-span-5">
                  <div className="flex items-center justify-between text-[11px] font-bold uppercase">
                    <span className="text-[#1e4d3b]">↓ {offer.peerName.split(' ')[0].toUpperCase()}&apos;S OFFERED BOOK</span>
                    <span className="rounded-full bg-[#bbeed5] px-2 py-0.5 text-[#013626]">
                      ✓ Verified Listing
                    </span>
                  </div>
                  <div className="mt-3 flex gap-3.5">
                    <BookCoverArt
                      title={offer.peerBook.title}
                      author={offer.peerBook.author}
                      coverStyle={offer.peerBook.coverStyle}
                      compact
                      className="h-28 w-20 shrink-0"
                    />
                    <div className="flex flex-1 flex-col justify-between">
                      <div>
                        <h3 className="font-editorial text-[16px] font-bold text-[#013626]">
                          {offer.peerBook.title}
                        </h3>
                        <p className="text-[12.5px] text-[#414944]">{offer.peerBook.author}</p>
                        <span className="mt-1.5 inline-block rounded-full bg-[#ece8df] px-2 py-0.5 text-[11px] font-bold text-[#013626]">
                          {offer.peerBook.grade}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-[13px] font-bold text-[#013626]">
                          ~{offer.peerBook.valueEgp} EGP
                        </span>
                        {offer.peerBook.proofPhotos && (
                          <div className="flex items-center gap-1.5">
                            {offer.peerBook.proofPhotos.map((src) => (
                              <img
                                key={src}
                                src={assetUrl(src)}
                                alt="Proof"
                                className="size-7 rounded object-cover ring-1 ring-[#013626]"
                              />
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Message */}
              <div className="mt-4 rounded-[10px] bg-[#f7f3ea] p-3.5 text-[13px] text-[#414944]">
                <p className="font-semibold text-[#013626]">
                  Message from {offer.peerName.split(' ')[0]}:
                </p>
                <p className="mt-1 italic">&ldquo;{offer.message}&rdquo;</p>
              </div>

              {/* Actions */}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                {offer.direction === 'received' ? (
                  <div className="flex flex-wrap gap-2.5">
                    <button
                      type="button"
                      onClick={() => updateExchangeStatus(offer.id, 'Accepted')}
                      disabled={offer.status === 'Accepted'}
                      className="rounded-[8px] bg-[#013626] px-4 py-2 text-[13px] font-semibold text-white hover:bg-[#1e4d3b] disabled:opacity-50"
                    >
                      {offer.status === 'Accepted' ? t.accepted : t.acceptOffer}
                    </button>
                    <Link
                      to="/exchanges/new"
                      className="rounded-[8px] bg-[#ece8df] px-4 py-2 text-[13px] font-semibold text-[#013626]"
                    >
                      ⇄ Counter Offer
                    </Link>
                    <button
                      type="button"
                      onClick={() => updateExchangeStatus(offer.id, 'Declined')}
                      className="rounded-[8px] bg-red-100 px-4 py-2 text-[13px] font-semibold text-red-700"
                    >
                      {t.decline}
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-wrap gap-2.5">
                    <button
                      type="button"
                      onClick={() => showToast(`Messaged ${offer.peerName}`)}
                      className="rounded-[8px] bg-[#f7f3ea] px-4 py-2 text-[13px] font-semibold text-[#013626] ring-1 ring-[#e6e2d9]"
                    >
                      Message {offer.peerName.split(' ')[0]}
                    </button>
                    <button
                      type="button"
                      onClick={() => updateExchangeStatus(offer.id, 'Cancelled')}
                      className="rounded-[8px] px-4 py-2 text-[13px] font-semibold text-red-700 hover:bg-red-50"
                    >
                      {t.cancelOffer}
                    </button>
                  </div>
                )}

                <Link
                  to={(() => {
                    const match = books.find(
                      (b) => b.title.toLowerCase() === offer.peerBook.title.toLowerCase()
                    );
                    return match ? `/books/${match.id}` : '/browse';
                  })()}
                  className="text-[13px] font-semibold text-[#013626] hover:underline"
                >
                  View Full Book Details &amp; Photos →
                </Link>
              </div>
            </section>
          ))}
        </div>

        {/* Fair Barter Protocol Banner */}
        <section className="mt-8 flex flex-col items-start justify-between gap-4 rounded-[16px] bg-white p-5 shadow-xs ring-1 ring-[#e6e2d9] sm:flex-row sm:items-center">
          <div className="flex items-center gap-3.5">
            <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#bbeed5] font-bold text-[#013626]">
              @
            </div>
            <div>
              <h3 className="font-editorial text-[17px] font-bold text-[#013626]">
                FASL 1:1 Barter Protocol Covenant · ميثاق التبادل العادل
              </h3>
              <p className="text-[13px] text-[#414944]">
                No cash exchange required. Both books are placed on temporary escrow hold until
                recipient inspection is verified by our courier or campus QR confirmation.
              </p>
            </div>
          </div>
          <Link
            to="/browse"
            className="shrink-0 rounded-[8px] bg-[#f7f3ea] px-4 py-2 text-[12.5px] font-semibold text-[#013626] ring-1 ring-[#e6e2d9]"
          >
            Browse Swap Pool ↗
          </Link>
        </section>
      </main>

      <StorefrontFooter />
    </div>
  );
}
