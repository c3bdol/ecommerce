import { assetUrl } from '../lib/asset';
import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AccountSubNav } from '../components/AccountSubNav';
import { BookCoverArt } from '../components/BookCoverArt';
import { StorefrontFooter } from '../components/StorefrontFooter';
import { StorefrontHeader } from '../components/StorefrontHeader';
import { useFasl } from '../context/FaslContext';
import { getT } from '../i18n/translations';

export function MyListingsPage() {
  const navigate = useNavigate();
  const { books, user, toggleListingStatus, deleteListing, language, showToast } = useFasl();
  const t = getT(language);
  const [tab, setTab] = useState<'All' | 'Active' | 'In Exchange' | 'Sold'>('All');
  const [query, setQuery] = useState('');

  const ownerId = user.uid || 'u-mohamed';

  const ownedBooks = useMemo(() => {
    return books.filter(
      (b) => b.sellerId === ownerId || (user.handle && b.sellerHandle === user.handle)
    );
  }, [books, ownerId, user.handle]);

  const shelfBooks = useMemo(() => {
    return ownedBooks.filter((b) => {
      if (tab !== 'All' && b.listingStatus !== tab) return false;
      if (query && !b.title.toLowerCase().includes(query.toLowerCase())) return false;
      return true;
    });
  }, [ownedBooks, tab, query]);

  const activeBooks = ownedBooks.filter((b) => b.listingStatus === 'Active');
  const activeValue = activeBooks.reduce((s, b) => s + b.priceEgp, 0);
  const totalViews = ownedBooks.reduce((s, b) => s + (b.views || 0), 0);
  const totalSaves = ownedBooks.reduce((s, b) => s + (b.saves || 0), 0);
  const inExchangeCount = ownedBooks.filter((b) => b.listingStatus === 'In Exchange').length;
  const soldBooks = ownedBooks.filter((b) => b.listingStatus === 'Sold');
  const soldValue = soldBooks.reduce((s, b) => s + b.priceEgp, 0);

  return (
    <div className="flex min-h-screen flex-col bg-[#f7f3ea]">
      <StorefrontHeader />
      <AccountSubNav />

      <main className="mx-auto w-full max-w-[1280px] flex-1 px-4 py-7 sm:px-8 lg:px-[40px]">
        {/* Breadcrumb + Title */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11.5px] font-bold uppercase tracking-[0.8px] text-[#7c5800]">
              CAIRO &amp; GIZA BOOKSHELF LEDGER
            </p>
            <div className="mt-1 flex flex-wrap items-center gap-3">
              <h1 className="font-editorial text-[30px] font-bold text-[#013626]">
                {t.myListingsTitle}
              </h1>
              <span className="rounded-full bg-[#bbeed5] px-3 py-0.5 text-[12px] font-bold text-[#013626]">
                {shelfBooks.length} Books Total
              </span>
            </div>
            <p className="mt-1 text-[14px] text-[#414944]">
              Manage your live marketplace volumes, review incoming 1:1 book exchange negotiations,
              and monitor escrow-protected payouts.
            </p>
          </div>

          <Link
            to="/sell"
            className="inline-flex h-[44px] shrink-0 items-center gap-2 rounded-[8px] bg-[#1e4d3b] px-5 text-[14px] font-semibold text-white shadow-xs hover:bg-[#013626]"
          >
            <img src={assetUrl("/assets/figma/212db.svg")} alt="" className="size-4" />
            <span>{t.newListingBtn}</span>
          </Link>
        </div>

        {/* KPI Cards */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              label: 'Active Market Value',
              val: `${activeValue} EGP`,
              sub: `Across ${activeBooks.length} live ${activeBooks.length === 1 ? 'listing' : 'listings'}`,
              icon: assetUrl('/assets/figma/4a1fb.svg'),
            },
            {
              label: 'Reader Inquiries',
              val: String(totalViews),
              badge: totalViews > 0 ? 'Live views' : undefined,
              sub: `${totalSaves} reader bookmark saves`,
              icon: assetUrl('/assets/figma/79fee.svg'),
            },
            {
              label: 'Pending Exchange',
              val: String(inExchangeCount),
              sub: user.university,
              highlight: inExchangeCount > 0 ? 'Volume reserved' : 'No active locks',
              icon: assetUrl('/assets/figma/d20cc.svg'),
            },
            {
              label: 'Recirculated Success',
              val: String(soldBooks.length),
              sub: `${soldValue} EGP collected & credited`,
              highlight: soldBooks.length > 0 ? 'Volume sold' : 'Ready to sell',
              icon: assetUrl('/assets/figma/fe55d.svg'),
            },
          ].map((kpi) => (
            <div
              key={kpi.label}
              className="rounded-[14px] bg-white p-4 shadow-xs ring-1 ring-[#e6e2d9]"
            >
              <div className="flex items-center justify-between text-[12px] font-medium text-[#717974]">
                <span>{kpi.label}</span>
                <img src={assetUrl(kpi.icon)} alt="" className="size-4" />
              </div>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-[24px] font-bold text-[#013626]">{kpi.val}</span>
                {kpi.badge && (
                  <span className="text-[12px] font-semibold text-[#1e4d3b]">{kpi.badge}</span>
                )}
                {kpi.highlight && (
                  <span className="text-[12px] font-semibold text-[#7c5800]">{kpi.highlight}</span>
                )}
              </div>
              <p className="mt-1 text-[12px] text-[#414944]">{kpi.sub}</p>
            </div>
          ))}
        </div>

        {/* Filter Bar */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {(['All', 'Active', 'In Exchange', 'Sold'] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTab(t)}
                className={`rounded-full px-4 py-1.5 text-[13px] font-semibold ${
                  tab === t
                    ? 'bg-[#013626] text-white'
                    : 'bg-white text-[#414944] ring-1 ring-[#e6e2d9] hover:bg-[#f7f3ea]'
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <img
              src={assetUrl("/assets/figma/b6fd1.svg")}
              alt=""
              className="pointer-events-none absolute left-3 top-3 size-3.5"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search my listings..."
              className="h-[38px] w-full rounded-[8px] border border-[#e6e2d9] bg-white pl-9 pr-3 text-[13px]"
            />
          </div>
        </div>

        {/* Listing Cards */}
        <div className="mt-5 flex flex-col gap-4">
          {shelfBooks.map((book) => {
            const isExchange = book.listingStatus === 'In Exchange';
            const isSold = book.listingStatus === 'Sold';

            return (
              <article
                key={book.id}
                className="flex flex-col gap-4 rounded-[16px] bg-white p-5 shadow-xs ring-1 ring-[#e6e2d9] sm:flex-row"
              >
                <Link to={`/books/${book.id}`} className="shrink-0">
                  <BookCoverArt
                    title={book.title}
                    arabicTitle={book.arabicTitle}
                    author={book.author}
                    badge={book.coverBadge}
                    coverStyle={book.coverStyle}
                    compact
                    className="h-[145px] w-[108px]"
                  />
                </Link>

                <div className="flex flex-1 flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#bbeed5] px-2.5 py-0.5 text-[11px] font-bold text-[#013626]">
                        <img src={assetUrl("/assets/figma/39912.svg")} alt="" className="size-3" />
                        {book.conditionGrade}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                          isExchange
                            ? 'bg-[#7c5800] text-white'
                            : isSold
                            ? 'bg-[#dddad1] text-[#414944]'
                            : 'bg-[#f1eee5] text-[#013626]'
                        }`}
                      >
                        {isExchange
                          ? 'In Exchange Negotiation'
                          : isSold
                          ? 'Status: Sold & Delivered'
                          : 'Active on Marketplace'}
                      </span>
                      {book.swapEligible && !isSold && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#ffdea8] px-2.5 py-0.5 text-[11px] font-bold text-[#6f4e00]">
                          <img src={assetUrl("/assets/figma/de9b4.svg")} alt="" className="size-3" />
                          Direct COD + 1:1 Swap
                        </span>
                      )}
                    </div>

                    <h2 className="font-editorial mt-2 text-[19px] font-bold text-[#013626]">
                      {book.title}
                    </h2>
                    <p className="text-[13px] text-[#414944]">
                      by <strong>{book.author}</strong> · {book.edition} · {book.hub}
                    </p>

                    <div className="mt-2 flex flex-wrap items-center gap-4 text-[12px] text-[#717974]">
                      <span className="inline-flex items-center gap-1">
                        <img src={assetUrl("/assets/figma/c85b4.svg")} alt="" className="size-3.5" />
                        Listed {book.listedAgo || '2 days ago'}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <img src={assetUrl("/assets/figma/45602.svg")} alt="" className="size-3.5" />
                        {book.views || 48} views
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <img src={assetUrl("/assets/figma/ee924.svg")} alt="" className="size-3.5" />
                        {book.saves || 6} saves
                      </span>
                    </div>

                    {isExchange && (
                      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-[10px] bg-[#fdf9f0] p-3 ring-1 ring-[#fdbf40]/60">
                        <div>
                          <p className="text-[12.5px] font-bold text-[#013626]">
                            ⇄ Offered in return: &ldquo;Palace Walk (بين القصرين)&rdquo; by Naguib
                            Mahfouz
                          </p>
                          <p className="text-[11.5px] text-[#717974]">
                            Sarah M. (4.9★, Dokki) · Verified FASL Member · Offer expires in 18 hrs
                          </p>
                        </div>
                        <span className="rounded-full bg-[#fdbf40] px-2.5 py-0.5 text-[11px] font-bold text-[#5e4200]">
                          Action Required
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#e6e2d9]/70 pt-3">
                    <div className="flex items-baseline gap-2">
                      <span className="text-[20px] font-bold text-[#013626]">
                        {book.priceEgp} EGP
                      </span>
                      <span className="text-[12px] text-[#717974]">
                        {isExchange
                          ? '· Pending 1:1 Swap'
                          : isSold
                          ? '· Payout released to Instapay'
                          : `or ${book.pageCredits} Page Credits`}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {isExchange ? (
                        <Link
                          to="/exchanges"
                          className="inline-flex items-center gap-1.5 rounded-[8px] bg-[#013626] px-4 py-2 text-[12.5px] font-semibold text-white"
                        >
                          <span>View Exchange Offer</span>
                          <img src={assetUrl("/assets/figma/f3113.svg")} alt="" className="size-3" />
                        </Link>
                      ) : isSold ? (
                        <>
                          <button
                            type="button"
                            onClick={() => showToast(`Opened Instapay receipt for ${book.title}`)}
                            className="inline-flex items-center gap-1.5 rounded-[8px] bg-[#f7f3ea] px-3 py-1.5 text-[12.5px] font-semibold text-[#013626] ring-1 ring-[#e6e2d9]"
                          >
                            <img src={assetUrl("/assets/figma/783af.svg")} alt="" className="size-3.5" />
                            <span>View Receipt</span>
                          </button>
                          <Link
                            to="/sell"
                            className="inline-flex items-center gap-1.5 rounded-[8px] bg-[#013626] px-3.5 py-1.5 text-[12.5px] font-semibold text-white"
                          >
                            <img src={assetUrl("/assets/figma/c2afe.svg")} alt="" className="size-3.5" />
                            <span>Re-list Similar Copy</span>
                          </Link>
                        </>
                      ) : (
                        <>
                          <button
                            type="button"
                            onClick={() => navigate(`/sell?edit=${book.id}`)}
                            className="inline-flex items-center gap-1.5 rounded-[8px] bg-white px-3 py-1.5 text-[12.5px] font-semibold text-[#013626] ring-1 ring-[#e6e2d9] hover:bg-[#f7f3ea]"
                          >
                            <img src={assetUrl("/assets/figma/3cefe.svg")} alt="" className="size-3.5" />
                            <span>Edit Listing</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => toggleListingStatus(book.id)}
                            className="inline-flex items-center gap-1.5 rounded-[8px] bg-white px-3 py-1.5 text-[12.5px] font-semibold text-[#7c5800] ring-1 ring-[#e6e2d9] hover:bg-[#fdf9f0]"
                          >
                            <img src={assetUrl("/assets/figma/5bfc6.svg")} alt="" className="size-3.5" />
                            <span>Deactivate</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => deleteListing(book.id)}
                            className="inline-flex items-center gap-1.5 rounded-[8px] bg-white px-3 py-1.5 text-[12.5px] font-semibold text-red-700 ring-1 ring-red-200 hover:bg-red-50"
                          >
                            <img src={assetUrl("/assets/figma/62e1b.svg")} alt="" className="size-3.5" />
                            <span>Delete</span>
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-[16px] bg-[#f1eee5] p-5 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <img src={assetUrl("/assets/figma/9ffaa.svg")} alt="" className="size-8 shrink-0" />
            <div>
              <p className="font-editorial text-[17px] font-bold text-[#013626]">
                Have more textbooks or novels sitting idle on your shelf?
              </p>
              <p className="text-[13px] text-[#414944]">
                List them in under 2 minutes. Our couriers handle doorstep pickup, condition
                verification, and immediate cash collection across Greater Cairo &amp; Giza.
              </p>
            </div>
          </div>
          <Link
            to="/sell"
            className="inline-flex shrink-0 items-center gap-2 rounded-[8px] bg-[#1e4d3b] px-5 py-2.5 text-[13.5px] font-semibold text-white"
          >
            <img src={assetUrl("/assets/figma/1f441.svg")} alt="" className="size-3.5" />
            <span>+ List Another Book</span>
          </Link>
        </div>
      </main>

      <StorefrontFooter />
    </div>
  );
}
