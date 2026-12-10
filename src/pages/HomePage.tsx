import { assetUrl } from '../lib/asset';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BookCoverArt } from '../components/BookCoverArt';
import { StorefrontFooter } from '../components/StorefrontFooter';
import { StorefrontHeader } from '../components/StorefrontHeader';
import { useFasl } from '../context/FaslContext';
import { INITIAL_CATEGORIES } from '../data/mockData';
import { getT, localizeCondition, currencyLabel } from '../i18n/translations';

const CATEGORY_ICONS = [
  assetUrl('/assets/figma/a3913.svg'),
  assetUrl('/assets/figma/8ab02.svg'),
  assetUrl('/assets/figma/e213a.svg'),
  assetUrl('/assets/figma/57cc6.svg'),
  assetUrl('/assets/figma/90aa2.svg'),
  assetUrl('/assets/figma/3b006.svg'),
];

export function HomePage() {
  const navigate = useNavigate();
  const { books, addToCart, wishlistIds, toggleWishlist, language } = useFasl();
  const [districtFilter, setDistrictFilter] = useState<'all' | 'swap'>('all');
  const t = getT(language);

  const featuredIds = [
    'yacoubian-building',
    'between-the-palaces',
    'clean-code',
    'clrs-algorithms',
  ];
  const featuredBooks = books
    .filter((b) => featuredIds.includes(b.id))
    .filter((b) => (districtFilter === 'swap' ? b.swapEligible : true));

  return (
    <div className="flex min-h-screen flex-col bg-[#f7f3ea]">
      <StorefrontHeader />

      <main className="mx-auto w-full max-w-[1280px] flex-1 px-4 pb-12 pt-8 sm:px-8 lg:px-[40px]">
        {/* Hero Parchment Spread */}
        <section className="relative overflow-hidden rounded-[16px] bg-[#fdf9f0] p-6 shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] sm:p-10 lg:p-[56px]">
          <div className="pointer-events-none absolute -right-16 -top-16 size-[384px] rounded-full bg-[rgba(253,191,64,0.12)] blur-[64px]" />
          <div className="pointer-events-none absolute -bottom-12 -left-12 size-[320px] rounded-full bg-[rgba(1,54,38,0.05)] blur-[40px]" />

          <div className="relative grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Copy & CTAs */}
            <div className="flex flex-col items-start lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#ece8df] px-3 py-1">
                <span className="size-2 rounded-full bg-[#fabc3e]" />
                <span className="text-[12px] font-medium tracking-[0.3px] text-[#013626]">
                  {t.heroBadge}
                </span>
              </div>

              <h1
                dir="auto"
                className="font-editorial mt-5 text-[34px] font-bold leading-[44px] text-[#013626] sm:text-[42px] sm:leading-[50px]"
              >
                {t.heroTitle}
              </h1>
              <h2 className="font-editorial mt-2.5 text-[20px] font-bold leading-[28px] text-[#1e4d3b] sm:text-[22px] sm:leading-[30px]">
                {t.heroSubtitle}
              </h2>

              <p className="mt-4 max-w-[640px] text-[15.5px] leading-[25px] text-[#414944]">
                {t.heroDesc}
              </p>

              <div className="mt-7 flex flex-wrap gap-3.5">
                <Link
                  to="/browse"
                  className="inline-flex h-[44px] items-center gap-2.5 rounded-[10px] bg-[#1e4d3b] px-6 text-[15px] font-semibold text-white shadow-xs transition hover:bg-[#013626]"
                >
                  <img src={assetUrl("/assets/figma/6117c.svg")} alt="" className="h-[13.33px] w-[18.33px]" />
                  <span>{t.ctaBrowse}</span>
                </Link>
                <Link
                  to="/sell"
                  className="inline-flex h-[44px] items-center gap-2.5 rounded-[10px] bg-white px-6 text-[15px] font-semibold text-[#1e4d3b] shadow-xs ring-1 ring-[#e6e2d9] transition hover:bg-[#f7f3ea]"
                >
                  <img src={assetUrl("/assets/figma/d129e.svg")} alt="" className="size-[16.67px]" />
                  <span>{t.ctaSell}</span>
                </Link>
              </div>

              {/* Trust Proof Metrics */}
              <div className="mt-8 grid w-full grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="rounded-[12px] bg-[#f7f3ea] p-3.5">
                  <p className="text-[20px] font-semibold leading-[28px] text-[#013626]">{books.length} Titles</p>
                  <p className="mt-1 text-[12px] font-medium text-[#414944]">
                    {t.stat1Label}
                  </p>
                </div>
                <div className="rounded-[12px] bg-[#f7f3ea] p-3.5">
                  <p className="text-[20px] font-semibold leading-[28px] text-[#013626]">15 Min</p>
                  <p className="mt-1 text-[12px] font-medium text-[#414944]">
                    {t.stat2Label}
                  </p>
                </div>
                <div className="rounded-[12px] bg-[#f7f3ea] p-3.5">
                  <p className="text-[20px] font-semibold leading-[28px] text-[#7c5800]">25–45 EGP</p>
                  <p className="mt-1 text-[12px] font-medium text-[#414944]">
                    {t.stat3Label}
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column: Tactile Book Jacket Mockup */}
            <div className="relative flex justify-center lg:col-span-5">
              <div className="relative w-full max-w-[384px]">
                <div className="flex flex-col gap-3 rounded-[16px] bg-white p-4 shadow-[0px_20px_25px_-5px_rgba(0,0,0,0.1),0px_8px_10px_-6px_rgba(0,0,0,0.1)]">
                  <Link
                    to="/books/between-the-palaces"
                    className="flex h-[176px] flex-col justify-between rounded-[12px] bg-[#1e4d3b] p-4 shadow-inner transition hover:brightness-105"
                  >
                    <div className="flex items-start justify-between">
                      <span className="text-[12px] font-medium uppercase tracking-[1.2px] text-[#8cbda6]">
                        MAKTABAT MISR ED.
                      </span>
                      <span className="rounded-full bg-[rgba(230,226,217,0.2)] px-2 py-0.5 text-[12px] font-medium text-white">
                        ثلاثية القاهرة
                      </span>
                    </div>
                    <div>
                      <p dir="auto" className="font-editorial text-[24px] font-bold leading-[30px] text-white">
                        بين القصرين
                      </p>
                      <p dir="auto" className="text-[12px] font-medium text-[#8cbda6]">
                        نجيب محفوظ · Naguib Mahfouz
                      </p>
                    </div>
                    <div className="flex items-center justify-between text-[12px]">
                      <span className="text-[#8cbda6]">Maadi Peer Hub</span>
                      <span className="font-bold text-[#ffdea8]">180 EGP</span>
                    </div>
                  </Link>

                  <Link
                    to="/books/yacoubian-building"
                    className="flex h-[112px] items-center justify-between rounded-[12px] bg-[#fdbf40] p-4 shadow-md transition hover:brightness-105"
                  >
                    <div>
                      <span className="text-[12px] font-medium uppercase tracking-[0.6px] text-[#5e4200]">
                        روايات الشروق
                      </span>
                      <p className="font-editorial text-[18px] font-bold leading-[26px] text-[#6f4e00]">
                        عمارة يعقوبيان
                      </p>
                      <p className="text-[12px] font-medium text-[#5e4200]">علاء الأسواني</p>
                    </div>
                    <span className="rounded-full bg-[rgba(253,249,240,0.85)] px-2.5 py-1 text-[14px] font-bold text-[#013626]">
                      95 ج.م
                    </span>
                  </Link>

                  <div className="flex items-center justify-between px-2 pt-1 text-[12px] font-medium text-[#717974]">
                    <div className="flex items-center gap-1.5">
                      <img src={assetUrl("/assets/figma/fcf3d.svg")} alt="" className="size-[13.33px]" />
                      <span>Verified Spine &amp; Free of Markings</span>
                    </div>
                    <span>Dokki · Zewail Hub</span>
                  </div>
                </div>

                {/* Floating Guarantee Tag */}
                <div className="absolute -right-3 -top-4 flex items-center gap-2 rounded-[12px] bg-[#fdbf40] px-3.5 py-2 shadow-md">
                  <img src={assetUrl("/assets/figma/bcb22.svg")} alt="" className="h-[15px] w-[12px]" />
                  <span className="text-[12px] font-bold text-[#6f4e00]">
                    100% Doorstep Inspection Guarantee
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section: FASL Protocol (3 Tactile Steps) */}
        <section className="mt-14">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[12px] font-bold uppercase tracking-[0.6px] text-[#7c5800]">
                {t.howEyebrow}
              </p>
              <h2 className="font-editorial mt-1.5 text-[28px] font-bold text-[#013626] sm:text-[32px]">
                {t.howTitle}
              </h2>
            </div>
            <Link
              to="/browse"
              className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#1e4d3b] hover:underline"
            >
              <span>{t.viewAll}</span>
              <img src={assetUrl("/assets/figma/041ad.svg")} alt="" className="size-[10.67px]" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                step: '01',
                title: t.step1Title,
                desc: t.step1Desc,
                pill: t.step1Pill,
                icon: assetUrl('/assets/figma/a830b.svg'),
                iconBg: 'bg-[#f1eee5]',
              },
              {
                step: '02',
                title: t.step2Title,
                desc: t.step2Desc,
                pill: t.step2Pill,
                icon: assetUrl('/assets/figma/afc37.svg'),
                iconBg: 'bg-[rgba(253,191,64,0.2)]',
              },
              {
                step: '03',
                title: t.step3Title,
                desc: t.step3Desc,
                pill: t.step3Pill,
                icon: assetUrl('/assets/figma/745c5.svg'),
                iconBg: 'bg-[#1e4d3b]',
              },
            ].map((item) => (
              <div
                key={item.step}
                className="flex flex-col justify-between rounded-[16px] bg-white p-6 shadow-xs ring-1 ring-[#e6e2d9]/60"
              >
                <div>
                  <div className={`flex size-11 items-center justify-center rounded-[12px] ${item.iconBg}`}>
                    <img src={assetUrl(item.icon)} alt="" className="size-5" />
                  </div>
                  <p className="mt-5 text-[11px] font-bold uppercase tracking-[0.8px] text-[#7c5800]">
                    {item.step}
                  </p>
                  <h3 className="font-editorial mt-1.5 text-[20px] font-bold text-[#013626]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-[22px] text-[#414944]">{item.desc}</p>
                </div>
                <div className="mt-5">
                  <span className="inline-flex rounded-full bg-[#f7f3ea] px-3 py-1 text-[12px] font-medium text-[#013626]">
                    {item.pill}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section: Categories */}
        <section className="mt-14">
          <p className="text-[11.5px] font-bold uppercase tracking-[0.6px] text-[#7c5800]">
            {t.categoriesEyebrow}
          </p>
          <h2 className="font-editorial mt-1 text-[26px] font-bold text-[#013626]">
            {t.categoriesTitle}
          </h2>

          <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {INITIAL_CATEGORIES.map((cat, idx) => (
              <button
                key={cat.key}
                type="button"
                onClick={() => navigate(`/browse?category=${encodeURIComponent(cat.name)}`)}
                className="flex flex-col items-start justify-between rounded-[14px] bg-white p-4 text-start shadow-xs ring-1 ring-[#e6e2d9]/70 transition hover:-translate-y-0.5 hover:ring-[#1e4d3b]"
              >
                <div className="flex size-10 items-center justify-center rounded-[10px] bg-[#f7f3ea]">
                  <img src={assetUrl(CATEGORY_ICONS[idx % CATEGORY_ICONS.length])} alt="" className="size-5" />
                </div>
                <div className="mt-4">
                  <p className="text-[14px] font-bold leading-snug text-[#013626]">
                    {language === 'ar' ? cat.ar : cat.name}
                  </p>
                  <p className="mt-1 text-[12px] text-[#717974]">{cat.count}</p>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Section: Featured Verified Listings */}
        <section className="mt-14">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[12px] font-bold uppercase tracking-[0.6px] text-[#7c5800]">
                {t.featuredEyebrow}
              </p>
              <h2 className="font-editorial mt-1 text-[28px] font-bold text-[#013626]">
                {t.featuredTitle}
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setDistrictFilter('all')}
                className={`rounded-[8px] px-3.5 py-1.5 text-[13px] font-medium ${
                  districtFilter === 'all'
                    ? 'bg-[#013626] text-white'
                    : 'bg-white text-[#414944] ring-1 ring-[#e6e2d9]'
                }`}
              >
                {t.allDistricts}
              </button>
              <button
                type="button"
                onClick={() => setDistrictFilter('swap')}
                className={`rounded-[8px] px-3.5 py-1.5 text-[13px] font-medium ${
                  districtFilter === 'swap'
                    ? 'bg-[#013626] text-white'
                    : 'bg-white text-[#414944] ring-1 ring-[#e6e2d9]'
                }`}
              >
                {t.openToSwap}
              </button>
            </div>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredBooks.map((book) => {
              const wished = wishlistIds.includes(book.id);
              return (
                <article
                  key={book.id}
                  className="flex flex-col justify-between rounded-[16px] bg-white p-3.5 shadow-xs ring-1 ring-[#e6e2d9]/80 transition hover:shadow-md"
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
                          className="h-[190px] w-full"
                        />
                      </Link>
                      <button
                        type="button"
                        onClick={() => toggleWishlist(book.id)}
                        className={`absolute right-2.5 top-2.5 flex size-8 items-center justify-center rounded-full shadow-xs ${
                          wished ? 'bg-[#fdbf40] text-[#013626]' : 'bg-white/85 text-[#414944]'
                        }`}
                        aria-label="Wishlist"
                      >
                        <img src={assetUrl("/assets/figma/394d4.svg")} alt="" className="size-4" />
                      </button>
                    </div>

                    <div className="mt-3.5 px-1">
                      <Link
                        to={`/books/${book.id}`}
                        className="font-editorial text-[16px] font-bold leading-snug text-[#013626] hover:underline line-clamp-2"
                      >
                        {book.arabicTitle || book.title}
                      </Link>
                      <p className="mt-1 text-[12.5px] text-[#717974] line-clamp-1">
                        {book.author} · {book.publisher}
                      </p>

                      <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                        <span className="rounded-full bg-[#bbeed5]/60 px-2 py-0.5 text-[11px] font-semibold text-[#013626]">
                          {localizeCondition(book.condition, language)}
                        </span>
                        {book.swapEligible && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-[rgba(253,191,64,0.2)] px-2 py-0.5 text-[11px] font-semibold text-[#6f4e00]">
                            <img src={assetUrl("/assets/figma/66daa.svg")} alt="" className="size-3" />
                            {t.openToSwap}
                          </span>
                        )}
                        {book.discountBadge && (
                          <span className="rounded-full bg-red-50 px-2 py-0.5 text-[11px] font-semibold text-red-700">
                            {book.discountBadge}
                          </span>
                        )}
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        <div className="flex items-baseline gap-1.5">
                          <span className="text-[18px] font-bold text-[#013626]">
                            {book.priceEgp} {currencyLabel(language)}
                          </span>
                          {book.originalPriceEgp && (
                            <span className="text-[12px] text-[#717974] line-through">
                              {book.originalPriceEgp} {currencyLabel(language)}
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-1 text-[11px] text-[#717974]">
                          <img src={assetUrl("/assets/figma/958e8.svg")} alt="" className="size-3" />
                          <span className="truncate max-w-[90px]">{book.hub}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => addToCart(book)}
                    className="mt-4 flex h-[40px] w-full items-center justify-center gap-2 rounded-[10px] bg-[#1e4d3b] text-[13.5px] font-semibold text-white transition hover:bg-[#013626]"
                  >
                    <img src={assetUrl("/assets/figma/4fc2d.svg")} alt="" className="size-4" />
                    <span>{t.addToCart}</span>
                  </button>
                </article>
              );
            })}
          </div>
        </section>

        {/* Section: 1:1 Swap + Sell CTA */}
        <section className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="flex flex-col justify-between rounded-[16px] bg-white p-6 shadow-xs ring-1 ring-[#e6e2d9]/70 lg:col-span-7">
            <div>
              <p className="text-[12px] font-bold uppercase tracking-[0.6px] text-[#7c5800]">
                {t.swapBannerEyebrow}
              </p>
              <h3 className="font-editorial mt-2 text-[22px] font-bold text-[#013626]">
                {t.swapBannerTitle}
              </h3>
              <p className="mt-2 text-[14px] leading-[22px] text-[#414944]">{t.swapBannerDesc}</p>
            </div>
            <div className="mt-6">
              <Link
                to="/exchanges"
                className="inline-flex h-[42px] items-center gap-2 rounded-[10px] bg-[#f7f3ea] px-5 text-[14px] font-semibold text-[#013626] ring-1 ring-[#e6e2d9] hover:bg-[#ece8df]"
              >
                <span>{t.swapBannerCta}</span>
              </Link>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-[16px] bg-[#013626] p-6 text-white shadow-xs lg:col-span-5">
            <div>
              <h3 className="font-editorial text-[22px] font-bold leading-snug text-white">
                {t.bottomCtaTitle}
              </h3>
              <p className="mt-2 text-[14px] leading-[21px] text-[#d5e5dc]">{t.bottomCtaDesc}</p>
            </div>

            <div className="mt-6">
              <Link
                to="/sell"
                className="flex h-[44px] items-center justify-center gap-2 rounded-[10px] bg-[#fdbf40] text-[15px] font-bold text-[#5e4200] transition hover:brightness-105"
              >
                <span>{t.bottomCtaBtn}</span>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <StorefrontFooter />
    </div>
  );
}
