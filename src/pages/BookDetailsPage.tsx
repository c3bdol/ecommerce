import { assetUrl } from '../lib/asset';
import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { BookCoverArt } from '../components/BookCoverArt';
import { StorefrontFooter } from '../components/StorefrontFooter';
import { StorefrontHeader } from '../components/StorefrontHeader';
import { useFasl } from '../context/FaslContext';
import { getT } from '../i18n/translations';

export function BookDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { books, addToCart, wishlistIds, toggleWishlist, reviews, addReview, language, showToast } =
    useFasl();
  const t = getT(language);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);
  const [activeTab, setActiveTab] = useState<'synopsis' | 'audit' | 'reviews' | 'swaps'>('synopsis');

  const book = books.find((b) => b.id === id);

  if (!book) {
    return (
      <div className="flex min-h-screen flex-col bg-[#f7f3ea]">
        <StorefrontHeader />
        <main className="mx-auto flex w-full max-w-[1280px] flex-1 items-center justify-center px-4 py-16">
          <div className="max-w-md rounded-[16px] bg-white p-8 text-center shadow-xs ring-1 ring-[#e6e2d9]">
            <h1 className="font-editorial text-[24px] font-bold text-[#013626]">{t.bookNotFound}</h1>
            <p className="mt-2 text-[14px] text-[#414944]">{t.bookNotFoundDesc}</p>
            <Link
              to="/browse"
              className="mt-5 inline-flex rounded-[10px] bg-[#1e4d3b] px-5 py-2.5 text-[13.5px] font-semibold text-white"
            >
              {t.browseAllBooks}
            </Link>
          </div>
        </main>
        <StorefrontFooter />
      </div>
    );
  }

  const galleryPhotos =
    book.photos && book.photos.length > 0
      ? book.photos
      : [
          book.coverImage || '',
          assetUrl('/assets/figma/e93c2.png'),
          assetUrl('/assets/figma/882dd.png'),
          assetUrl('/assets/figma/6497c.png'),
        ];

  const wished = wishlistIds.includes(book.id);

  const relatedBooks = books
    .filter((b) => b.id !== book.id && b.listingStatus !== 'Quarantined')
    .slice(0, 4);

  const mainPhotoSrc =
    activePhotoIdx === 0 && book.coverImage ? book.coverImage : galleryPhotos[activePhotoIdx];
  const sellerInitials = book.sellerName
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="flex min-h-screen flex-col bg-[#f7f3ea]">
      <StorefrontHeader />

      <main className="mx-auto w-full max-w-[1280px] flex-1 px-4 py-6 sm:px-8 lg:px-[40px]">
        {/* Breadcrumb + Hub Badge */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-6 text-[13px] text-[#717974]">
          <div className="flex items-center gap-2">
            <Link to="/" className="hover:text-[#013626]">
              Home
            </Link>
            <span>/</span>
            <Link to="/browse" className="hover:text-[#013626]">
              {book.category}
            </Link>
            <span>/</span>
            <span className="font-semibold text-[#013626]">{book.title}</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#bbeed5] px-3 py-1 text-[12px] font-semibold text-[#013626]">
              <img src={assetUrl("/assets/figma/89af3.svg")} alt="" className="size-3.5" />
              {t.doorstepVerified}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ece8df] px-3 py-1 text-[12px] font-medium text-[#414944]">
              <img src={assetUrl("/assets/figma/92ef3.svg")} alt="" className="size-3.5" />
              {book.hub}
            </span>
          </div>
        </div>

        {/* Main 2-Col Split */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Column: Photo Gallery + Seller + Covenant */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            <div className="rounded-[16px] bg-white p-4 shadow-xs ring-1 ring-[#e6e2d9]">
              <div className="relative aspect-[4/4.3] overflow-hidden rounded-[12px] bg-[#f1eee5]">
                {mainPhotoSrc ? (
                  <img
                    src={assetUrl(mainPhotoSrc)}
                    alt={book.title}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <BookCoverArt
                    title={book.title}
                    arabicTitle={book.arabicTitle}
                    author={book.author}
                    badge={book.coverBadge}
                    coverStyle={book.coverStyle}
                    className="h-full w-full"
                  />
                )}
                <div className="absolute left-3 top-3 flex flex-col gap-1.5">
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#bbeed5] px-2.5 py-1 text-[11.5px] font-bold text-[#013626] shadow-xs">
                    <img src={assetUrl("/assets/figma/bdb65.svg")} alt="" className="size-3.5" />
                    Condition: {book.conditionGrade}
                  </span>
                  <span className="rounded-md bg-[#31302b]/80 px-2 py-0.5 text-[10.5px] font-mono text-white">
                    Batch #CAI-5829
                  </span>
                </div>

                <div className="absolute right-3 top-3 flex gap-2">
                  <button
                    type="button"
                    onClick={() => toggleWishlist(book.id)}
                    className={`flex size-9 items-center justify-center rounded-full shadow-xs ${
                      wished ? 'bg-[#fdbf40]' : 'bg-[#fdf9f0]/90'
                    }`}
                  >
                    <img src={assetUrl("/assets/figma/f03e3.svg")} alt="Wishlist" className="size-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => showToast('Listing link copied to clipboard')}
                    className="flex size-9 items-center justify-center rounded-full bg-[#fdf9f0]/90 shadow-xs"
                  >
                    <img src={assetUrl("/assets/figma/e2c87.svg")} alt="Share" className="size-4" />
                  </button>
                </div>

                <div className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-md bg-[#31302b]/80 px-2.5 py-1 text-[11px] font-medium text-white">
                  <img src={assetUrl("/assets/figma/560a5.svg")} alt="" className="size-3.5" />
                  <span>{activePhotoIdx + 1} / 4 Physical Photos</span>
                </div>
              </div>

              {/* Thumbnails */}
              <div className="mt-3 grid grid-cols-4 gap-2.5">
                {['Cover', 'Spine', 'Pages', 'ISBN'].map((label, idx) => (
                  <button
                    key={label}
                    type="button"
                    onClick={() => setActivePhotoIdx(idx)}
                    className={`overflow-hidden rounded-[8px] border-2 text-left transition ${
                      activePhotoIdx === idx
                        ? 'border-[#013626] ring-2 ring-[#013626]/20'
                        : 'border-[#e6e2d9]'
                    }`}
                  >
                    {galleryPhotos[idx] ? (
                      <img
                        src={assetUrl(galleryPhotos[idx])}
                        alt={label}
                        className="h-16 w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-16 w-full items-center justify-center bg-[#1e4d3b] text-[11px] font-bold text-[#fdbf40]">
                        {book.title.slice(0, 12)}
                      </div>
                    )}
                    <div
                      className={`py-1 text-center text-[11px] font-semibold ${
                        activePhotoIdx === idx
                          ? 'bg-[#013626] text-white'
                          : 'bg-[#f7f3ea] text-[#414944]'
                      }`}
                    >
                      {label}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Seller Card */}
            <div className="rounded-[16px] bg-white p-5 shadow-xs ring-1 ring-[#e6e2d9]">
              <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.5px] text-[#717974]">
                <span>BOOK RECIRCULATOR &amp; OWNER</span>
                <span className="inline-flex items-center gap-1 text-[#013626]">
                  <img src={assetUrl("/assets/figma/9953c.svg")} alt="" className="size-3.5" />
                  Faculty Verified
                </span>
              </div>

              <div className="mt-3 flex items-center gap-3">
                <div className="relative shrink-0">
                  <div className="flex size-12 items-center justify-center rounded-full bg-[#013626] text-[15px] font-bold text-[#fdbf40] ring-2 ring-[#bbeed5]">
                    {sellerInitials}
                  </div>
                  <span className="absolute -bottom-1 -right-1 flex size-5 items-center justify-center rounded-full bg-[#013626]">
                    <img src={assetUrl("/assets/figma/aca00.svg")} alt="" className="size-3" />
                  </span>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-[#013626]">{book.sellerName}</span>
                    <span className="rounded-full bg-[#bbeed5] px-2 py-0.5 text-[10.5px] font-semibold text-[#013626]">
                      Verified Student
                    </span>
                  </div>
                  <p className="text-[12.5px] text-[#414944]">{book.sellerUniversity}</p>
                  <p className="mt-0.5 flex items-center gap-2 text-[12px] text-[#717974]">
                    <span className="font-semibold text-[#7c5800]">★ {book.sellerRating}</span>
                    <span>· {book.sellerTrades} successful recirculations</span>
                    <span>· 100% response</span>
                  </p>
                </div>
              </div>

              <div className="mt-4 flex items-center gap-3 rounded-[8px] bg-[#f7f3ea] p-3">
                <img src={assetUrl("/assets/figma/0f83b.svg")} alt="" className="size-5 shrink-0" />
                <div>
                  <p className="text-[12.5px] font-semibold text-[#013626]">
                    Ships within 24h via {book.hub}
                  </p>
                  <p className="text-[11.5px] text-[#414944]">
                    Available for consolidated doorstep delivery or instant hub dropoff handoff.
                  </p>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between pt-1 text-[12.5px]">
                <button
                  type="button"
                  onClick={() => showToast(`Opened chat thread with ${book.sellerName}`)}
                  className="inline-flex items-center gap-1.5 font-semibold text-[#013626] hover:underline"
                >
                  <img src={assetUrl("/assets/figma/aa83b.svg")} alt="" className="size-4" />
                  <span>Chat with {book.sellerName.split(' ')[0]}</span>
                </button>
                <Link
                  to="/browse"
                  className="inline-flex items-center gap-1 font-medium text-[#414944] hover:text-[#013626]"
                >
                  <span>View seller&apos;s other 6 books</span>
                  <img src={assetUrl("/assets/figma/755f3.svg")} alt="" className="h-2.5 w-1.5" />
                </Link>
              </div>
            </div>

            {/* 15-Minute Handshake */}
            <div className="flex items-start gap-3 rounded-[14px] bg-[#f1eee5] p-4 shadow-xs">
              <img src={assetUrl("/assets/figma/be5eb.svg")} alt="" className="mt-0.5 size-6 shrink-0" />
              <div>
                <p className="text-[13.5px] font-bold text-[#013626]">
                  The FASL 15-Minute Handshake
                </p>
                <p className="mt-1 text-[12.5px] leading-[19px] text-[#414944]">
                  Every FASL courier waits at your doorstep for up to 15 minutes while you thumb
                  through this copy. Only release your cash after satisfying yourself with its
                  condition.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Title, Price, Inspection Note, Actions */}
          <div className="flex flex-col gap-5 lg:col-span-7">
            <div className="rounded-[16px] bg-white p-6 shadow-xs ring-1 ring-[#e6e2d9]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11.5px] font-bold uppercase tracking-[0.8px] text-[#7c5800]">
                  {book.category}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-[rgba(255,222,168,0.5)] px-3 py-0.5 text-[11.5px] font-semibold text-[#6f4e00]">
                  <img src={assetUrl("/assets/figma/2bdda.svg")} alt="" className="size-3.5" />
                  In High Demand (Ain Shams &amp; AUC)
                </span>
              </div>

              <h1 className="font-editorial mt-3 text-[30px] font-bold leading-tight text-[#013626]">
                {book.title}
              </h1>
              <p className="mt-1.5 text-[15px] text-[#414944]">
                By <strong className="text-[#013626]">{book.author}</strong>
              </p>

              {/* Publication Meta Ribbon */}
              <div className="mt-4 grid grid-cols-1 gap-2 rounded-[10px] bg-[#f7f3ea] p-3.5 text-[12.5px] text-[#414944] sm:grid-cols-2">
                <div className="flex items-center gap-2">
                  <img src={assetUrl("/assets/figma/da247.svg")} alt="" className="size-4" />
                  <span>{book.publisher}</span>
                </div>
                <div className="flex items-center gap-2">
                  <img src={assetUrl("/assets/figma/9a8ab.svg")} alt="" className="size-4" />
                  <span>{book.pages} Pages · {book.edition}</span>
                </div>
                <div className="flex items-center gap-2">
                  <img src={assetUrl("/assets/figma/f4911.svg")} alt="" className="size-4" />
                  <span>{book.language} Edition</span>
                </div>
                <div className="flex items-center gap-2">
                  <img src={assetUrl("/assets/figma/72e00.svg")} alt="" className="size-4" />
                  <span>ISBN: {book.isbn}</span>
                </div>
              </div>

              {/* Price Box */}
              <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-[12px] bg-[#fdf9f0] p-4 ring-1 ring-[#e6e2d9]">
                <div>
                  <div className="flex items-baseline gap-2.5">
                    <span className="text-[32px] font-bold text-[#013626]">
                      {book.priceEgp} EGP
                    </span>
                    {book.originalPriceEgp && (
                      <span className="text-[15px] text-[#717974] line-through">
                        {book.originalPriceEgp} EGP New
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 text-[12.5px] text-[#414944]">
                    Save {book.originalPriceEgp ? book.originalPriceEgp - book.priceEgp : 200} EGP
                    compared to new imported bookstore stock in Cairo.
                  </p>
                </div>

                <div className="flex items-center gap-2 rounded-[10px] bg-[#ffdea8] px-3.5 py-2">
                  <img src={assetUrl("/assets/figma/3be14.svg")} alt="" className="size-5" />
                  <div>
                    <p className="text-[12.5px] font-bold text-[#6f4e00]">
                      +{book.pageCredits} Page Credits Earned
                    </p>
                    <p className="text-[11px] text-[#6f4e00]">Cash on Delivery or Swap</p>
                  </div>
                </div>
              </div>

              {/* Seller's Inspection Field Note */}
              <div className="mt-5 rounded-[12px] bg-[#f7f3ea] p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#bbeed5] px-2.5 py-0.5 text-[12px] font-bold text-[#013626]">
                    <img src={assetUrl("/assets/figma/d9783.svg")} alt="" className="size-3.5" />
                    {book.conditionGrade}
                  </span>
                  <span className="text-[11.5px] text-[#717974]">
                    Audited by FASL Cairo Hub · Catalog ID: #FSL-9002-CC
                  </span>
                </div>

                <div className="mt-3 rounded-[8px] bg-white p-3.5">
                  <div className="flex items-center gap-2 text-[12.5px] font-bold text-[#013626]">
                    <img src={assetUrl("/assets/figma/9ff10.svg")} alt="" className="size-4" />
                    <span>Seller&apos;s Inspection Field Note:</span>
                  </div>
                  <p className="mt-1.5 text-[13.5px] italic leading-[21px] text-[#414944]">
                    &ldquo;{book.conditionNote}&rdquo;
                  </p>
                </div>

                <div className="mt-3 grid grid-cols-3 gap-2 text-center text-[11.5px]">
                  <div className="rounded-[8px] bg-white py-2">
                    <p className="font-bold text-[#013626]">No Highlighting</p>
                    <p className="text-[#717974]">Verified clean</p>
                  </div>
                  <div className="rounded-[8px] bg-white py-2">
                    <p className="font-bold text-[#013626]">Solid Spine</p>
                    <p className="text-[#717974]">No loose leaves</p>
                  </div>
                  <div className="rounded-[8px] bg-white py-2">
                    <p className="font-bold text-[#013626]">Original Edition</p>
                    <p className="text-[#717974]">Verified Print</p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-5 flex flex-col gap-3">
                <button
                  type="button"
                  onClick={() => {
                    addToCart(book);
                    navigate('/cart');
                  }}
                  className="flex h-[48px] w-full items-center justify-center gap-2 rounded-[12px] bg-[#013626] text-[15.5px] font-semibold text-white shadow-sm transition hover:bg-[#1e4d3b]"
                >
                  <img src={assetUrl("/assets/figma/a4a02.svg")} alt="" className="size-4" />
                  <span>Add to Cart (Pay {book.priceEgp} EGP on Delivery)</span>
                </button>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <Link
                    to={`/exchanges/new?target=${book.id}`}
                    className="flex h-[44px] items-center justify-center gap-2 rounded-[10px] border border-[#e6e2d9] bg-white text-[14px] font-semibold text-[#013626] hover:bg-[#f7f3ea]"
                  >
                    <img src={assetUrl("/assets/figma/c94c4.svg")} alt="" className="size-4" />
                    <span>Propose a 1:1 Book Swap</span>
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      addToCart(book);
                      navigate('/cart');
                    }}
                    className="flex h-[44px] items-center justify-center gap-2 rounded-[10px] bg-[#fdbf40] text-[14px] font-bold text-[#5e4200] hover:brightness-105"
                  >
                    <img src={assetUrl("/assets/figma/7e1a1.svg")} alt="" className="size-4" />
                    <span>Use 40 Page Credits</span>
                  </button>
                </div>
              </div>

              {/* Safe Recirculation Guarantees */}
              <div className="mt-5 flex flex-col gap-2.5 rounded-[12px] bg-[rgba(236,232,223,0.6)] p-4 text-[12.5px] text-[#414944]">
                <div className="flex items-start gap-2.5">
                  <img src={assetUrl("/assets/figma/aaaeb.svg")} alt="" className="mt-0.5 size-4 shrink-0" />
                  <p>
                    <strong className="text-[#013626]">Doorstep Physical Inspection:</strong> Courier
                    waits 15 minutes while you review page margins and binding before releasing
                    payment.
                  </p>
                </div>
                <div className="flex items-start gap-2.5">
                  <img src={assetUrl("/assets/figma/b3d56.svg")} alt="" className="mt-0.5 size-4 shrink-0" />
                  <p>
                    <strong className="text-[#013626]">72-Hour Return &amp; Dispute Escrow:</strong>{' '}
                    Full refund protection if the edition, binding, or clean margins do not match
                    this audit.
                  </p>
                </div>
                <div className="flex items-start gap-2.5">
                  <img src={assetUrl("/assets/figma/6879e.svg")} alt="" className="mt-0.5 size-4 shrink-0" />
                  <p>
                    <strong className="text-[#013626]">Consolidated Cairo &amp; Giza Shipping:</strong>{' '}
                    Flat 45 EGP door-to-door handoff across Maadi, Zamalek, Dokki, Heliopolis, and
                    New Cairo.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Lower Tabs Section */}
        <section className="mt-10">
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'synopsis', label: 'Synopsis & Architecture' },
              { id: 'audit', label: 'Condition Audit Report' },
              { id: 'reviews', label: 'Student Reviews (12)' },
              { id: 'swaps', label: 'Swap Matches in Cairo' },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTab(t.id as typeof activeTab)}
                className={`rounded-[10px] px-4 py-2 text-[13.5px] font-semibold transition ${
                  activeTab === t.id
                    ? 'bg-[#013626] text-white'
                    : 'bg-white text-[#414944] ring-1 ring-[#e6e2d9] hover:bg-[#f7f3ea]'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="mt-4 rounded-[16px] bg-white p-6 shadow-xs ring-1 ring-[#e6e2d9]">
            {activeTab === 'synopsis' && (
              <div>
                <h2 className="font-editorial text-[22px] font-bold text-[#013626]">
                  The Timeless Standard for {book.category}
                </h2>
                <p className="mt-3 text-[14.5px] leading-[24px] text-[#414944]">
                  {book.title} by {book.author} remains one of the most circulated volumes across
                  Greater Cairo campuses and independent book clubs. This verified copy is held at{' '}
                  <strong>{book.hub}</strong> and ships in 100% recycled Egyptian kraft parcel
                  wrapping.
                </p>
                <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div className="rounded-[12px] bg-[#f7f3ea] p-4">
                    <div className="flex items-center gap-2 font-bold text-[#013626]">
                      <img src={assetUrl("/assets/figma/1d5c5.svg")} alt="" className="size-4" />
                      <span>Core Edition Highlights</span>
                    </div>
                    <ul className="mt-2.5 list-disc pl-5 text-[13.5px] leading-[22px] text-[#414944]">
                      <li>Complete {book.pages}-page print with verified ISBN {book.isbn}</li>
                      <li>Inspected spine integrity and clean archival margins</li>
                      <li>Eligible for 15-minute doorstep unboxing check</li>
                    </ul>
                  </div>
                  <div className="rounded-[12px] bg-[#f7f3ea] p-4">
                    <div className="flex items-center gap-2 font-bold text-[#013626]">
                      <img src={assetUrl("/assets/figma/56d32.svg")} alt="" className="size-4" />
                      <span>Academic Course Alignment</span>
                    </div>
                    <ul className="mt-2.5 list-disc pl-5 text-[13.5px] leading-[22px] text-[#414944]">
                      <li>Ain Shams University: {book.courseTag || 'CSE331 Software Engineering'}</li>
                      <li>Cairo University (CUFE): Core Reference Track</li>
                      <li>AUC &amp; GUC Peer Book Exchange Ring</li>
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'audit' && (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="rounded-[12px] bg-[#f7f3ea] p-4">
                  <p className="text-[12px] font-bold text-[#7c5800]">SPINE &amp; BINDING</p>
                  <p className="mt-1 text-[16px] font-bold text-[#013626]">9.5 / 10</p>
                  <p className="mt-1 text-[13px] text-[#414944]">Tightly glued, zero split signatures.</p>
                </div>
                <div className="rounded-[12px] bg-[#f7f3ea] p-4">
                  <p className="text-[12px] font-bold text-[#7c5800]">INTERIOR MARGINS</p>
                  <p className="mt-1 text-[16px] font-bold text-[#013626]">Unmarked</p>
                  <p className="mt-1 text-[13px] text-[#414944]">Zero neon highlighter or ink bleed.</p>
                </div>
                <div className="rounded-[12px] bg-[#f7f3ea] p-4">
                  <p className="text-[12px] font-bold text-[#7c5800]">HUB INSPECTOR</p>
                  <p className="mt-1 text-[16px] font-bold text-[#013626]">{book.hub}</p>
                  <p className="mt-1 text-[13px] text-[#414944]">Sealed in tamper-evident sleeve.</p>
                </div>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="flex flex-col gap-4">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!reviewComment.trim()) return;
                    addReview(book.id, reviewRating, reviewComment.trim());
                    setReviewComment('');
                  }}
                  className="rounded-[12px] border border-[#e6e2d9] bg-[#fdf9f0] p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-[13.5px] font-bold text-[#013626]">{t.leaveReview}</p>
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setReviewRating(star)}
                          className={`text-[16px] ${star <= reviewRating ? 'text-[#d49617]' : 'text-[#d8d3c8]'}`}
                          aria-label={`Rate ${star} stars`}
                        >
                          ★
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="mt-2.5 flex flex-col gap-2 sm:flex-row">
                    <input
                      type="text"
                      value={reviewComment}
                      onChange={(e) => setReviewComment(e.target.value)}
                      placeholder={t.reviewPlaceholder}
                      className="h-[40px] flex-1 rounded-[8px] border border-[#e6e2d9] bg-white px-3 text-[13.5px]"
                    />
                    <button
                      type="submit"
                      className="h-[40px] rounded-[8px] bg-[#013626] px-4 text-[13px] font-semibold text-white hover:bg-[#1e4d3b]"
                    >
                      {t.postReview}
                    </button>
                  </div>
                </form>

                {reviews.filter((r) => r.bookId === book.id).length > 0 ? (
                  reviews
                    .filter((r) => r.bookId === book.id)
                    .map((r) => (
                      <div key={r.id} className="rounded-[12px] bg-[#f7f3ea] p-4">
                        <div className="flex items-center justify-between">
                          <p className="text-[13.5px] font-bold text-[#013626]">
                            {r.customerName}{' '}
                            {r.customerHandle && (
                              <span className="font-normal text-[#717974]">{r.customerHandle}</span>
                            )}
                          </p>
                          <span className="text-[12.5px] font-bold text-[#d49617]">
                            {'★'.repeat(r.rating)}
                            <span className="ml-2 text-[11px] font-normal text-[#717974]">
                              {r.createdAt}
                            </span>
                          </span>
                        </div>
                        <p className="mt-1 text-[13.5px] text-[#414944]">{r.comment}</p>
                      </div>
                    ))
                ) : (
                  [
                    {
                      name: 'Salma Nour · Cairo Univ',
                      text: 'Arrived at Dokki in 22 hours. Checked the spine with the courier for 5 mins—spotless copy.',
                    },
                    {
                      name: 'Youssef T. · Ain Shams',
                      text: 'Saved 570 EGP over bookstore prices and used 40 Page Credits.',
                    },
                  ].map((r) => (
                    <div key={r.name} className="rounded-[12px] bg-[#f7f3ea] p-4">
                      <p className="text-[13.5px] font-bold text-[#013626]">{r.name}</p>
                      <p className="mt-1 text-[13.5px] text-[#414944]">{r.text}</p>
                    </div>
                  ))
                )}
              </div>
            )}

            {activeTab === 'swaps' && (
              <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <p className="text-[15px] font-bold text-[#013626]">
                    3 Readers near {book.hub} are open to 1:1 swaps for this title
                  </p>
                  <p className="mt-1 text-[13.5px] text-[#414944]">
                    Offer any active book from your shelf with zero platform commission.
                  </p>
                </div>
                <Link
                  to={`/exchanges/new?target=${book.id}`}
                  className="rounded-[10px] bg-[#1e4d3b] px-5 py-2.5 text-[13.5px] font-semibold text-white"
                >
                  Propose Swap →
                </Link>
              </div>
            )}
          </div>
        </section>

        {/* Related Volumes */}
        <section className="mt-12">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-[12px] font-bold uppercase tracking-[0.6px] text-[#7c5800]">
                RECIRCULATING IN GREATER CAIRO
              </p>
              <h2 className="font-editorial mt-1 text-[24px] font-bold text-[#013626]">
                Related Engineering &amp; Literary Volumes
              </h2>
            </div>
            <Link
              to="/browse"
              className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#1e4d3b] hover:underline"
            >
              <span>Explore All Books</span>
              <img src={assetUrl("/assets/figma/53da5.svg")} alt="" className="size-3" />
            </Link>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {relatedBooks.map((rel) => (
              <article
                key={rel.id}
                className="flex flex-col justify-between rounded-[14px] bg-white p-3.5 shadow-xs ring-1 ring-[#e6e2d9]"
              >
                <div>
                  <Link to={`/books/${rel.id}`}>
                    <BookCoverArt
                      title={rel.title}
                      arabicTitle={rel.arabicTitle}
                      author={rel.author}
                      badge={rel.coverBadge}
                      coverStyle={rel.coverStyle}
                      coverImage={rel.coverImage}
                      className="h-[175px] w-full"
                    />
                  </Link>
                  <Link
                    to={`/books/${rel.id}`}
                    className="font-editorial mt-3 block text-[15px] font-bold text-[#013626] hover:underline line-clamp-1"
                  >
                    {rel.title}
                  </Link>
                  <p className="text-[12px] text-[#717974] line-clamp-1">{rel.author}</p>
                  <p className="mt-1 flex items-center gap-1 text-[11.5px] text-[#717974]">
                    <img src={assetUrl("/assets/figma/958e8.svg")} alt="" className="size-3" />
                    <span>{rel.hub}</span>
                  </p>
                </div>
                <div className="mt-3 flex items-center justify-between border-t border-[#e6e2d9]/60 pt-2.5">
                  <span className="text-[15px] font-bold text-[#013626]">{rel.priceEgp} EGP</span>
                  <Link
                    to={`/books/${rel.id}`}
                    className="rounded-[6px] bg-[#f7f3ea] px-2.5 py-1 text-[12px] font-semibold text-[#013626] hover:bg-[#ece8df]"
                  >
                    View Copy
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      <StorefrontFooter />
    </div>
  );
}
