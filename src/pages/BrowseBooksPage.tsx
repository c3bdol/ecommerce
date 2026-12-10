import { assetUrl } from '../lib/asset';
import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { BookCoverArt } from '../components/BookCoverArt';
import { StorefrontFooter } from '../components/StorefrontFooter';
import { StorefrontHeader } from '../components/StorefrontHeader';
import { useFasl } from '../context/FaslContext';
import { INITIAL_CATEGORIES } from '../data/mockData';
import { getT, localizeCondition, currencyLabel } from '../i18n/translations';
import type { ConditionTier } from '../types/fasl';

const HUBS = [
  'All Hubs',
  'Dokki Hub',
  'Maadi Peer Hub',
  'FASL Maadi Hub',
  'Giza Univ Hub',
  'Zamalek Cultural Hub',
  'Nasr City Hub',
  'New Cairo Hub',
];

export function BrowseBooksPage() {
  const [searchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'All';

  const { books, searchQuery, setSearchQuery, addToCart, wishlistIds, toggleWishlist, language } =
    useFasl();
  const t = getT(language);
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [selectedCondition, setSelectedCondition] = useState<ConditionTier | 'All'>('All');
  const [swapOnly, setSwapOnly] = useState(false);
  const [maxPrice, setMaxPrice] = useState(600);
  const [selectedHub, setSelectedHub] = useState('All Hubs');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc'>('featured');

  const filteredBooks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = books.filter((b) => {
      if (b.listingStatus === 'Quarantined') return false;
      if (
        q &&
        !b.title.toLowerCase().includes(q) &&
        !b.author.toLowerCase().includes(q) &&
        !(b.arabicTitle || '').includes(q) &&
        !b.isbn.toLowerCase().includes(q)
      ) {
        return false;
      }
      if (
        selectedCategory !== 'All' &&
        b.category !== selectedCategory &&
        !(b.categories || []).includes(selectedCategory)
      ) {
        return false;
      }
      if (selectedCondition !== 'All' && b.condition !== selectedCondition) return false;
      if (swapOnly && !b.swapEligible) return false;
      if (b.priceEgp > maxPrice) return false;
      if (selectedHub !== 'All Hubs' && b.hub !== selectedHub) return false;
      return true;
    });

    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.priceEgp - b.priceEgp);
    if (sortBy === 'price-desc') return [...list].sort((a, b) => b.priceEgp - a.priceEgp);
    return list;
  }, [books, searchQuery, selectedCategory, selectedCondition, swapOnly, maxPrice, selectedHub, sortBy]);

  const resetAll = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedCondition('All');
    setSwapOnly(false);
    setMaxPrice(600);
    setSelectedHub('All Hubs');
    setSortBy('featured');
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#f7f3ea]">
      <StorefrontHeader />

      <main className="mx-auto w-full max-w-[1280px] flex-1 px-4 py-8 sm:px-8 lg:px-[40px]">
        {/* Top Utility & Curated Sub-bar */}
        <section className="flex flex-col justify-between gap-4 border-b border-[#e6e2d9] pb-6 lg:flex-row lg:items-end">
          <div>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#bbeed5] px-3 py-0.5 text-[11.5px] font-semibold text-[#013626]">
                <span className="size-1.5 rounded-full bg-[#013626]" />
                Cairo &amp; Giza Curated Book Catalog
              </span>
              <span className="text-[12px] text-[#717974]">Verified peer shelf</span>
            </div>
            <h1 className="font-editorial mt-2 text-[32px] font-bold text-[#013626]">
              {t.browseTitle}
            </h1>
            <p className="mt-1 text-[14.5px] text-[#414944]">
              {t.browseSub}
            </p>
          </div>

          <div className="flex items-center gap-4 rounded-[12px] bg-white px-4 py-3 shadow-xs ring-1 ring-[#e6e2d9]">
            <div className="flex size-10 items-center justify-center rounded-[10px] bg-[#ece8df]">
              <img src={assetUrl("/assets/figma/3ee35.svg")} alt="" className="size-5" />
            </div>
            <div>
              <p className="text-[11px] font-medium text-[#717974]">{t.activeCatalog}</p>
              <p className="text-[16px] font-bold text-[#013626]">
                {filteredBooks.length} {t.verifiedCount}
              </p>
            </div>
            <div className="h-8 w-px bg-[#e6e2d9]" />
            <div>
              <p className="text-[11px] font-medium text-[#717974]">{t.swapPoolLabel}</p>
              <p className="text-[16px] font-bold text-[#7c5800]">
                {books.filter((b) => b.swapEligible).length} {t.openCount}
              </p>
            </div>
          </div>
        </section>

        {/* Search & Quick Hub Bar */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-[12px] bg-white p-3 shadow-xs ring-1 ring-[#e6e2d9]">
          <div className="relative flex-1 min-w-[240px]">
            <img
              src={assetUrl("/assets/figma/96c49.svg")}
              alt=""
              className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.searchPlaceholder}
              className="h-[42px] w-full rounded-[8px] border border-[#e6e2d9] bg-[#fdf9f0] pl-10 pr-4 text-[14px] text-[#1c1c16] focus:outline-none focus:ring-2 focus:ring-[#1e4d3b]/30"
            />
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <select
              value={selectedHub}
              onChange={(e) => setSelectedHub(e.target.value)}
              className="h-[42px] rounded-[8px] border border-[#e6e2d9] bg-white px-3 text-[13.5px] font-medium text-[#013626]"
            >
              {HUBS.map((h) => (
                <option key={h} value={h}>
                  {h}
                </option>
              ))}
            </select>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              className="h-[42px] rounded-[8px] border border-[#e6e2d9] bg-white px-3 text-[13.5px] font-medium text-[#013626]"
            >
              <option value="featured">{t.sortFeatured}</option>
              <option value="price-asc">{t.sortPriceAsc}</option>
              <option value="price-desc">{t.sortPriceDesc}</option>
            </select>
          </div>
        </div>

        {/* Main Sidebar + Bento Grid */}
        <div className="mt-7 grid grid-cols-1 gap-7 lg:grid-cols-12">
          {/* Left Faceted Sidebar */}
          <aside className="flex flex-col gap-5 lg:col-span-3">
            <div className="rounded-[16px] bg-white p-5 shadow-xs ring-1 ring-[#e6e2d9]">
              <div className="flex items-center justify-between border-b border-[#e6e2d9] pb-3">
                <h2 className="font-editorial text-[18px] font-bold text-[#013626]">
                  {t.filtersTitle}
                </h2>
                <button
                  type="button"
                  onClick={resetAll}
                  className="text-[12px] font-semibold text-[#1e4d3b] hover:underline"
                >
                  {t.resetAll}
                </button>
              </div>

              {/* Categories */}
              <div className="mt-4">
                <p className="text-[12px] font-bold uppercase tracking-[0.5px] text-[#717974]">
                  Categories
                </p>
                <div className="mt-2.5 flex flex-col gap-1.5">
                  <button
                    type="button"
                    onClick={() => setSelectedCategory('All')}
                    className={`rounded-[8px] px-2.5 py-1.5 text-left text-[13.5px] ${
                      selectedCategory === 'All'
                        ? 'bg-[#1e4d3b] font-semibold text-white'
                        : 'text-[#414944] hover:bg-[#f7f3ea]'
                    }`}
                  >
                    {t.allCategories} ({books.length})
                  </button>
                  {INITIAL_CATEGORIES.map((c) => (
                    <button
                      key={c.key}
                      type="button"
                      onClick={() => setSelectedCategory(c.name)}
                      className={`flex items-center justify-between rounded-[8px] px-2.5 py-1.5 text-start text-[13px] ${
                        selectedCategory === c.name
                          ? 'bg-[#1e4d3b] font-semibold text-white'
                          : 'text-[#414944] hover:bg-[#f7f3ea]'
                      }`}
                    >
                      <span className="truncate">{language === 'ar' ? c.ar : c.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Physical Condition Rubric */}
              <div className="mt-5 border-t border-[#e6e2d9] pt-4">
                <p className="text-[12px] font-bold uppercase tracking-[0.5px] text-[#717974]">
                  {t.conditionTitle}
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {(['All', 'Like New', 'Very Good', 'Good'] as const).map((tier) => (
                    <button
                      key={tier}
                      type="button"
                      onClick={() => setSelectedCondition(tier)}
                      className={`rounded-full px-3 py-1 text-[12px] font-medium ${
                        selectedCondition === tier
                          ? 'bg-[#013626] text-white'
                          : 'bg-[#f7f3ea] text-[#414944] hover:bg-[#ece8df]'
                      }`}
                    >
                      {localizeCondition(tier, language)}
                    </button>
                  ))}
                </div>
              </div>

              {/* Transaction Modes */}
              <div className="mt-5 border-t border-[#e6e2d9] pt-4">
                <p className="text-[12px] font-bold uppercase tracking-[0.5px] text-[#717974]">
                  {t.transactionProtocol}
                </p>
                <label className="mt-2.5 flex items-center gap-2 text-[13.5px] text-[#1c1c16]">
                  <input
                    type="checkbox"
                    checked={swapOnly}
                    onChange={(e) => setSwapOnly(e.target.checked)}
                    className="size-4 accent-[#013626]"
                  />
                  <span>{t.swapOnlyLabel}</span>
                </label>
              </div>

              {/* Price Range */}
              <div className="mt-5 border-t border-[#e6e2d9] pt-4">
                <div className="flex items-center justify-between">
                  <p className="text-[12px] font-bold uppercase tracking-[0.5px] text-[#717974]">
                    Max Price (EGP)
                  </p>
                  <span className="text-[13px] font-bold text-[#013626]">{maxPrice} EGP</span>
                </div>
                <input
                  type="range"
                  min={80}
                  max={600}
                  step={10}
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="mt-2 w-full accent-[#1e4d3b]"
                />
                <div className="flex justify-between text-[11px] text-[#717974]">
                  <span>80 EGP</span>
                  <span>600 EGP</span>
                </div>
              </div>
            </div>

            {/* Community Callout: Swap Credits Promo */}
            <div className="rounded-[16px] bg-[#013626] p-5 text-white shadow-xs">
              <h3 className="font-editorial text-[18px] font-bold text-[#fdbf40]">
                Swap With Page Credits
              </h3>
              <p className="mt-2 text-[13px] leading-[20px] text-[#d5e5dc]">
                Turn your read novels and used semester textbooks into FASL Page Credits to trade
                without cash.
              </p>
              <Link
                to="/sell"
                className="mt-4 inline-flex w-full items-center justify-center rounded-[8px] bg-[#fdbf40] px-4 py-2 text-[13px] font-bold text-[#5e4200] hover:brightness-105"
              >
                + List a Book for Credits
              </Link>
            </div>
          </aside>

          {/* Right Product Listing Grid */}
          <section className="lg:col-span-9">
            <div className="mb-5 flex items-center justify-between rounded-[12px] bg-[#fdf9f0] px-4 py-3 ring-1 ring-[#e6e2d9]">
              <p className="text-[13px] text-[#414944]">
                <strong className="text-[#013626]">{filteredBooks.length}</strong>{' '}
                {language === 'ar' ? 'كتاب متاح للمعاينة والشحن' : 'verified copies available'}
              </p>
              <Link to="/exchanges" className="text-[12.5px] font-semibold text-[#1e4d3b] hover:underline">
                {t.swapBannerCta} →
              </Link>
            </div>

            {filteredBooks.length === 0 ? (
              <div className="rounded-[16px] bg-white p-12 text-center shadow-xs ring-1 ring-[#e6e2d9]">
                  <p className="font-editorial text-[20px] font-bold text-[#013626]">
                    {t.noBooksFound}
                  </p>
                  <p className="mt-2 text-[14px] text-[#414944]">{t.noBooksSub}</p>
                  <button
                    type="button"
                    onClick={resetAll}
                    className="mt-4 rounded-[8px] bg-[#1e4d3b] px-5 py-2 text-[13.5px] font-semibold text-white"
                  >
                    {t.resetAll}
                  </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {filteredBooks.map((book) => {
                  const wished = wishlistIds.includes(book.id);
                  return (
                    <article
                      key={book.id}
                      className="flex flex-col justify-between rounded-[16px] bg-white p-4 shadow-xs ring-1 ring-[#e6e2d9]/80 transition hover:shadow-md"
                    >
                      <div>
                        <div className="relative">
                          <Link to={`/books/${book.id}`}>
                            <BookCoverArt
                              title={book.title}
                              arabicTitle={book.arabicTitle}
                              author={book.author}
                              badge={book.coverBadge}
                              coverStyle={book.coverStyle}
                              coverImage={book.coverImage}
                              className="h-[195px] w-full"
                            />
                          </Link>
                          <button
                            type="button"
                            onClick={() => toggleWishlist(book.id)}
                            className={`absolute right-2.5 top-2.5 flex size-8 items-center justify-center rounded-full shadow-xs ${
                              wished ? 'bg-[#fdbf40]' : 'bg-white/90'
                            }`}
                          >
                            <img src={assetUrl("/assets/figma/394d4.svg")} alt="" className="size-4" />
                          </button>
                        </div>

                        <div className="mt-3.5">
                          <Link
                            to={`/books/${book.id}`}
                            className="font-editorial text-[16px] font-bold leading-snug text-[#013626] hover:underline line-clamp-2"
                          >
                            {book.arabicTitle ? `${book.arabicTitle} (${book.title})` : book.title}
                          </Link>
                          <p className="mt-1 text-[12.5px] text-[#717974] line-clamp-1">
                            {book.author} · {book.publisher}
                          </p>

                          <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                            <span className="rounded-full bg-[#bbeed5]/60 px-2 py-0.5 text-[11px] font-semibold text-[#013626]">
                              {localizeCondition(book.condition, language)}
                            </span>
                            {book.swapEligible && (
                              <span className="rounded-full bg-[#ffdea8] px-2 py-0.5 text-[11px] font-semibold text-[#6f4e00]">
                                ⇄ {t.swapEligible}
                              </span>
                            )}
                          </div>

                          <p className="mt-2 text-[11.5px] text-[#717974]">
                            📍 {book.hub} · Seller: {book.sellerName}
                          </p>
                        </div>
                      </div>

                      <div className="mt-4 border-t border-[#e6e2d9]/70 pt-3">
                        <div className="flex items-center justify-between">
                          <div>
                            <span className="text-[18px] font-bold text-[#013626]">
                              {book.priceEgp} {currencyLabel(language)}
                            </span>
                            {book.originalPriceEgp && (
                              <span className="ml-1.5 text-[12px] text-[#717974] line-through">
                                {book.originalPriceEgp}
                              </span>
                            )}
                          </div>
                          <div className="flex items-center gap-2">
                            <Link
                              to={`/books/${book.id}`}
                              className="rounded-[8px] border border-[#e6e2d9] bg-[#fdf9f0] px-2.5 py-1.5 text-[12px] font-semibold text-[#013626] hover:bg-[#ece8df]"
                            >
                              {t.viewCopy}
                            </Link>
                            <button
                              type="button"
                              onClick={() => addToCart(book)}
                              className="rounded-[8px] bg-[#1e4d3b] px-3 py-1.5 text-[12px] font-semibold text-white hover:bg-[#013626]"
                            >
                              {t.addToCart}
                            </button>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </section>
        </div>
      </main>

      <StorefrontFooter />
    </div>
  );
}
