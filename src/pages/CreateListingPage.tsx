import { assetUrl } from '../lib/asset';
import { type FormEvent, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { StorefrontFooter } from '../components/StorefrontFooter';
import { StorefrontHeader } from '../components/StorefrontHeader';
import { useFasl } from '../context/FaslContext';
import type { ConditionTier } from '../types/fasl';

const CONDITION_TIERS: {
  tier: ConditionTier;
  ar: string;
  desc: string;
  note: string;
}[] = [
  {
    tier: 'Like New',
    ar: 'كالجديد',
    desc: 'Unread crisp state, zero spine creases, no handwritten names, pristine archival edges.',
    note: 'Top valuation payout',
  },
  {
    tier: 'Very Good',
    ar: 'جيد جداً',
    desc: 'Solid spine integrity, clean textblock, zero highlighters. Minor shelf wear on corner flaps.',
    note: 'Recommended for technical books',
  },
  {
    tier: 'Good',
    ar: 'جيد',
    desc: 'Firm binding, readable throughout. Light pencil marginalia or light page toning permissible.',
    note: 'High student demand',
  },
  {
    tier: 'Acceptable',
    ar: 'مستعمل',
    desc: 'Intact binding, highlighting present, scuffed covers. Complete text with no missing leaves.',
    note: 'Budget study volume',
  },
];

const PHOTOS = [
  { label: '01 Front Cover', src: assetUrl('/assets/figma/a0ee6.png') },
  { label: '02 Spine Integrity', src: assetUrl('/assets/figma/bbfae.png') },
  { label: '03 Page Edges', src: assetUrl('/assets/figma/4e142.png') },
  { label: '04 Barcode / ISBN', src: assetUrl('/assets/figma/8f9fe.png') },
];

export function CreateListingPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const editId = searchParams.get('edit');
  const { books, addBookListing, updateBookListing, user, showToast } = useFasl();

  const editingBook = editId ? books.find((b) => b.id === editId) : undefined;

  const [isbn, setIsbn] = useState(editingBook?.isbn || '');
  const [title, setTitle] = useState(editingBook?.title || '');
  const [author, setAuthor] = useState(editingBook?.author || '');
  const [category, setCategory] = useState(editingBook?.category || 'Computer Science');
  const [courseTag, setCourseTag] = useState(editingBook?.courseTag || '');
  const [edition, setEdition] = useState(editingBook?.edition || '');
  const [format, setFormat] = useState('Paperback');
  const [condition, setCondition] = useState<ConditionTier>(editingBook?.condition || 'Very Good');
  const [notes, setNotes] = useState(editingBook?.conditionNote || '');
  const [priceEgp, setPriceEgp] = useState(editingBook?.priceEgp || 200);
  const [acceptCod, setAcceptCod] = useState(true);
  const [acceptSwap, setAcceptSwap] = useState(editingBook?.swapEligible ?? true);
  const [acceptCredits, setAcceptCredits] = useState(true);

  const handleAutofill = () => {
    setTitle('Designing Data-Intensive Applications (2nd Print)');
    setAuthor('Martin Kleppmann');
    setEdition("O'Reilly Media · 1st Edition");
    setFormat('Paperback · 611 pages · Acid-free');
    setPriceEgp(480);
    showToast('Autofilled metadata from ISBN registry');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!user.isSignedIn) {
      showToast('Please sign in to publish a book listing.');
      navigate('/login');
      return;
    }
    if (editingBook) {
      updateBookListing(editingBook.id, {
        title,
        author,
        publisher: (edition || 'Independent Edition').split('·')[0].trim(),
        edition: edition || 'Standard Edition',
        isbn: isbn || editingBook.isbn,
        category,
        courseTag,
        priceEgp: Number(priceEgp),
        pageCredits: Math.min(80, Math.round(Number(priceEgp) * 0.25)),
        condition,
        conditionGrade: `Grade A- · ${condition}`,
        conditionNote: notes || editingBook.conditionNote,
        swapEligible: acceptSwap,
      });
      navigate('/listings');
      return;
    }
    addBookListing({
      id: `book-${Date.now()}`,
      title,
      author,
      publisher: (edition || 'Independent Edition').split('·')[0].trim(),
      edition: edition || 'Standard Edition',
      pages: 320,
      language: 'English',
      isbn: isbn || '978-0000000000',
      category,
      courseTag,
      priceEgp: Number(priceEgp),
      originalPriceEgp: Math.round(Number(priceEgp) * 1.8),
      pageCredits: Math.min(80, Math.round(Number(priceEgp) * 0.25)),
      condition,
      conditionGrade: `Grade A- · ${condition}`,
      conditionNote: notes || 'Clean pre-owned copy ready for doorstep inspection.',
      hub: `${user.district} Hub`,
      district: user.district || 'Minya',
      sellerId: user.uid || 'u-mohamed',
      sellerName: user.name,
      sellerHandle: user.handle,
      sellerUniversity: user.university,
      sellerRating: 5.0,
      sellerTrades: 1,
      swapEligible: acceptSwap,
      coverStyle: 'emerald',
      coverBadge: 'Peer Listed',
      photos: PHOTOS.map((p) => p.src),
      listingStatus: 'Active',
      views: 1,
      saves: 0,
      listedAgo: 'Just now',
    });
    navigate('/listings');
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#f7f3ea]">
      <StorefrontHeader />

      <main className="mx-auto w-full max-w-[1280px] flex-1 px-4 py-7 sm:px-8 lg:px-[40px]">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-[12.5px] text-[#717974]">
          <Link to="/" className="inline-flex items-center gap-1 hover:text-[#013626]">
            <img src={assetUrl("/assets/figma/77362.svg")} alt="" className="size-3" />
            <span>Home</span>
          </Link>
          <span>/</span>
          <Link to="/listings" className="hover:text-[#013626]">
            My Listings
          </Link>
          <span>/</span>
          <span className="font-semibold text-[#013626]">Create New Listing</span>
        </div>

        {/* Editorial Header */}
        <section className="mt-4 flex flex-col justify-between gap-4 rounded-[16px] bg-[#fdf9f0] p-6 ring-1 ring-[#e6e2d9] lg:flex-row lg:items-center">
          <div>
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-[#ece8df] px-3 py-0.5 text-[11px] font-bold uppercase tracking-[0.6px] text-[#013626]">
                CATALOG LISTING PORTAL
              </span>
              <span className="text-[12px] text-[#7c5800]">· Bilingual Verification</span>
            </div>
            <h1 className="font-editorial mt-2 text-[28px] font-bold text-[#013626] sm:text-[32px]">
              List a Pre-Owned Book · عرض كتاب للبيع أو التبادل
            </h1>
            <p className="mt-1 text-[14px] text-[#414944]">
              Join Cairo&apos;s circular library network. Connect academic volumes and cherished
              literary editions with verified local bibliophiles.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 rounded-[12px] bg-white px-4 py-3 text-[12px] font-semibold text-[#013626] shadow-xs ring-1 ring-[#e6e2d9]">
            <span className="inline-flex items-center gap-1.5">
              <img src={assetUrl("/assets/figma/72116.svg")} alt="" className="size-3.5" />
              Doorstep Courier
            </span>
            <span className="inline-flex items-center gap-1.5">
              <img src={assetUrl("/assets/figma/e4fe2.svg")} alt="" className="size-3.5" />
              0% Upfront Listing
            </span>
            <span className="inline-flex items-center gap-1.5">
              <img src={assetUrl("/assets/figma/0791e.svg")} alt="" className="size-3.5" />
              15-Min Doorstep Guarantee
            </span>
          </div>
        </section>

        <form onSubmit={handleSubmit} className="mt-7 grid grid-cols-1 gap-7 lg:grid-cols-12">
          {/* Left 7 Cols */}
          <div className="flex flex-col gap-6 lg:col-span-7">
            {/* 01 Book Info & Metadata */}
            <section className="rounded-[16px] bg-white p-6 shadow-xs ring-1 ring-[#e6e2d9]">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="flex size-6 items-center justify-center rounded-full bg-[#013626] text-[12px] font-bold text-white">
                    01
                  </span>
                  <h2 className="font-editorial text-[19px] font-bold text-[#013626]">
                    Book Information &amp; Metadata
                  </h2>
                </div>
                <span className="text-[12px] text-[#717974]">معلومات المجلد</span>
              </div>

              <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                <div className="relative flex-1">
                  <img
                    src={assetUrl("/assets/figma/50626.svg")}
                    alt=""
                    className="pointer-events-none absolute left-3 top-3.5 size-4"
                  />
                  <input
                    type="text"
                    value={isbn}
                    onChange={(e) => setIsbn(e.target.value)}
                    placeholder="Enter 13-digit ISBN..."
                    className="h-[44px] w-full rounded-[8px] border border-[#e6e2d9] bg-[#fdf9f0] pl-10 pr-3 text-[14px]"
                  />
                </div>
                <button
                  type="button"
                  onClick={handleAutofill}
                  className="inline-flex h-[44px] items-center justify-center gap-2 rounded-[8px] bg-[#013626] px-4 text-[13.5px] font-semibold text-white hover:bg-[#1e4d3b]"
                >
                  <img src={assetUrl("/assets/figma/bc227.svg")} alt="" className="size-4" />
                  <span>Quick Autofill via ISBN</span>
                </button>
              </div>

              <div className="mt-4 flex flex-col gap-4">
                <div>
                  <div className="flex justify-between text-[12.5px] font-semibold text-[#013626]">
                    <label>Book Title *</label>
                    <span className="font-normal text-[#717974]">اسم الكتاب المطبوع</span>
                  </div>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                    className="mt-1.5 h-[44px] w-full rounded-[8px] border border-[#e6e2d9] bg-[#fdf9f0] px-3 text-[14px]"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-[12.5px] font-semibold text-[#013626]">
                    <label>Author(s) *</label>
                    <span className="font-normal text-[#717974]">المؤلف أو المترجم</span>
                  </div>
                  <input
                    type="text"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    required
                    className="mt-1.5 h-[44px] w-full rounded-[8px] border border-[#e6e2d9] bg-[#fdf9f0] px-3 text-[14px]"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="text-[12.5px] font-semibold text-[#013626]">
                      Discipline / Category
                    </label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="mt-1.5 h-[44px] w-full rounded-[8px] border border-[#e6e2d9] bg-[#fdf9f0] px-3 text-[14px]"
                    >
                      <option>Computer Science</option>
                      <option>الأدب والروايات</option>
                      <option>Medicine &amp; Clinical</option>
                      <option>Business &amp; Finance</option>
                      <option>Philosophy &amp; Thought</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-[12.5px] font-semibold text-[#013626]">
                      University / Course Tag{' '}
                      <span className="font-normal text-[#717974]">(Optional)</span>
                    </label>
                    <input
                      type="text"
                      value={courseTag}
                      onChange={(e) => setCourseTag(e.target.value)}
                      className="mt-1.5 h-[44px] w-full rounded-[8px] border border-[#e6e2d9] bg-[#fdf9f0] px-3 text-[14px]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="text-[12.5px] font-semibold text-[#013626]">
                      Edition &amp; Print Impression
                    </label>
                    <input
                      type="text"
                      value={edition}
                      onChange={(e) => setEdition(e.target.value)}
                      className="mt-1.5 h-[44px] w-full rounded-[8px] border border-[#e6e2d9] bg-[#fdf9f0] px-3 text-[14px]"
                    />
                  </div>
                  <div>
                    <label className="text-[12.5px] font-semibold text-[#013626]">
                      Format &amp; Binding
                    </label>
                    <input
                      type="text"
                      value={format}
                      onChange={(e) => setFormat(e.target.value)}
                      className="mt-1.5 h-[44px] w-full rounded-[8px] border border-[#e6e2d9] bg-[#fdf9f0] px-3 text-[14px]"
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* 02 Physical Condition Rubric */}
            <section className="rounded-[16px] bg-white p-6 shadow-xs ring-1 ring-[#e6e2d9]">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="flex size-6 items-center justify-center rounded-full bg-[#013626] text-[12px] font-bold text-white">
                    02
                  </span>
                  <h2 className="font-editorial text-[19px] font-bold text-[#013626]">
                    Physical Condition Rubric
                  </h2>
                </div>
                <span className="text-[12px] font-semibold text-[#7c5800]">
                  Standard FASL 4-Tier Assessment
                </span>
              </div>
              <p className="mt-2 text-[13px] text-[#414944]">
                Select the accurate physical status. Doorstep verification courier conducts a tactile
                check matching this grade upon pickup in Greater Cairo.
              </p>

              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {CONDITION_TIERS.map((item) => {
                  const active = condition === item.tier;
                  return (
                    <button
                      key={item.tier}
                      type="button"
                      onClick={() => setCondition(item.tier)}
                      className={`flex flex-col justify-between rounded-[12px] p-4 text-left transition ${
                        active
                          ? 'border-2 border-[#013626] bg-[#eefaf3] shadow-sm'
                          : 'border border-[#e6e2d9] bg-[#fdf9f0] hover:border-[#1e4d3b]/50'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="text-[16px] font-bold text-[#013626]">
                            {active ? '✓ ' : ''}
                            {item.tier}
                          </span>
                          <span
                            className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                              active
                                ? 'bg-[#013626] text-white'
                                : 'bg-[#ece8df] text-[#414944]'
                            }`}
                          >
                            {item.ar}
                          </span>
                        </div>
                        <p className="mt-2 text-[12.5px] leading-[18px] text-[#414944]">
                          {item.desc}
                        </p>
                      </div>
                      <p className="mt-3 text-[11.5px] font-semibold text-[#1e4d3b]">{item.note}</p>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* 03 Seller Inspection Notes */}
            <section className="rounded-[16px] bg-white p-6 shadow-xs ring-1 ring-[#e6e2d9]">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="flex size-6 items-center justify-center rounded-full bg-[#013626] text-[12px] font-bold text-white">
                    03
                  </span>
                  <h2 className="font-editorial text-[19px] font-bold text-[#013626]">
                    Seller&apos;s Inspection Notes
                  </h2>
                </div>
                <span className="text-[12px] text-[#717974]">ملاحظات الفحص الشخصي</span>
              </div>
              <textarea
                rows={4}
                maxLength={600}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="mt-4 w-full rounded-[10px] border border-[#e6e2d9] bg-[#fdf9f0] p-3.5 text-[13.5px] leading-[21px]"
              />
              <div className="mt-2 flex justify-between text-[11.5px] text-[#717974]">
                <span>Arabic &amp; English notes welcomed</span>
                <span>{notes.length} / 600 characters</span>
              </div>
            </section>

            {/* 04 Valuation & Exchange Terms */}
            <section className="rounded-[16px] bg-white p-6 shadow-xs ring-1 ring-[#e6e2d9]">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="flex size-6 items-center justify-center rounded-full bg-[#013626] text-[12px] font-bold text-white">
                    04
                  </span>
                  <h2 className="font-editorial text-[19px] font-bold text-[#013626]">
                    Valuation &amp; Exchange Terms
                  </h2>
                </div>
                <span className="text-[12px] text-[#717974]">التسعير والتبادل</span>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-12">
                <div className="sm:col-span-5">
                  <label className="text-[12.5px] font-semibold text-[#013626]">
                    Listing Price (EGP) *
                  </label>
                  <div className="mt-1.5 flex h-[46px] items-center rounded-[8px] border border-[#e6e2d9] bg-[#fdf9f0] px-3">
                    <input
                      type="number"
                      min={30}
                      max={3000}
                      value={priceEgp}
                      onChange={(e) => setPriceEgp(Number(e.target.value))}
                      className="w-full bg-transparent text-[18px] font-bold text-[#013626] focus:outline-none"
                    />
                    <span className="text-[12.5px] font-semibold text-[#717974]">EGP / ج.م</span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 rounded-[10px] bg-[#f7f3ea] p-3.5 sm:col-span-7">
                  <img src={assetUrl("/assets/figma/ff731.svg")} alt="" className="mt-0.5 size-4 shrink-0" />
                  <div>
                    <p className="text-[12.5px] font-bold text-[#013626]">Cairo Retail Benchmark</p>
                    <p className="mt-0.5 text-[11.5px] text-[#414944]">
                      Brand new copy retails at ~920 EGP in Zamalek bookshops. At {priceEgp} EGP,
                      buyer saves ~{Math.max(0, 920 - priceEgp)} EGP ensuring rapid pickup.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex flex-col gap-2.5">
                <p className="text-[12.5px] font-semibold text-[#013626]">
                  Acceptable Recirculation Channels
                </p>
                <label className="flex items-start gap-2.5 rounded-[10px] bg-[#fdf9f0] p-3 text-[13px]">
                  <input
                    type="checkbox"
                    checked={acceptCod}
                    onChange={(e) => setAcceptCod(e.target.checked)}
                    className="mt-0.5 size-4 accent-[#013626]"
                  />
                  <span>
                    <strong>Direct Cash on Delivery (COD) or InstaPay</strong>{' '}
                    <span className="ml-1 rounded bg-[#bbeed5] px-1.5 py-0.5 text-[10.5px] font-bold text-[#013626]">
                      Standard
                    </span>
                  </span>
                </label>
                <label className="flex items-start gap-2.5 rounded-[10px] bg-[#fdf9f0] p-3 text-[13px]">
                  <input
                    type="checkbox"
                    checked={acceptSwap}
                    onChange={(e) => setAcceptSwap(e.target.checked)}
                    className="mt-0.5 size-4 accent-[#013626]"
                  />
                  <span>
                    <strong>Accept 1:1 Book Swaps</strong>{' '}
                    <span className="ml-1 rounded bg-[#ffdea8] px-1.5 py-0.5 text-[10.5px] font-bold text-[#6f4e00]">
                      Peer Exchange
                    </span>
                  </span>
                </label>
                <label className="flex items-start gap-2.5 rounded-[10px] bg-[#fdf9f0] p-3 text-[13px]">
                  <input
                    type="checkbox"
                    checked={acceptCredits}
                    onChange={(e) => setAcceptCredits(e.target.checked)}
                    className="mt-0.5 size-4 accent-[#013626]"
                  />
                  <span>
                    <strong>Accept FASL Page Credits</strong>{' '}
                    <span className="ml-1 rounded bg-[#fdbf40] px-1.5 py-0.5 text-[10.5px] font-bold text-[#5e4200]">
                      +{priceEgp} Credits
                    </span>
                  </span>
                </label>
              </div>
            </section>
          </div>

          {/* Right 5 Cols: Photos + Covenant + Forecast + Publish */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            {/* Verification Photos */}
            <section className="rounded-[16px] bg-white p-6 shadow-xs ring-1 ring-[#e6e2d9]">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <img src={assetUrl("/assets/figma/46c3e.svg")} alt="" className="size-4" />
                  <h2 className="font-editorial text-[17px] font-bold text-[#013626]">
                    Verification Photos (4 Angles)
                  </h2>
                </div>
                <span className="text-[12px] font-semibold text-[#1e4d3b]">4 / 4 Required</span>
              </div>
              <p className="mt-1.5 text-[12.5px] text-[#414944]">
                Unfiltered camera shots enable instantaneous algorithmic verification and swift
                approval by our Cairo catalog team.
              </p>

              <button
                type="button"
                onClick={() => showToast('All 4 physical inspection angles verified')}
                className="mt-4 flex w-full flex-col items-center justify-center rounded-[12px] border-2 border-dashed border-[#d5d0c4] bg-[#fdf9f0] py-5 text-center hover:border-[#1e4d3b]"
              >
                <img src={assetUrl("/assets/figma/1b61f.svg")} alt="" className="size-8" />
                <p className="mt-2 text-[13px] font-bold text-[#013626]">
                  Drag &amp; drop additional angle shots
                </p>
                <p className="text-[11px] text-[#717974]">
                  Supported: JPG, HEIC, PNG up to 12MB each
                </p>
              </button>

              <div className="mt-4 grid grid-cols-2 gap-3">
                {PHOTOS.map((p) => (
                  <div
                    key={p.label}
                    className="relative overflow-hidden rounded-[10px] bg-[#ece8df] ring-1 ring-[#e6e2d9]"
                  >
                    <img src={assetUrl(p.src)} alt={p.label} className="aspect-[4/3] w-full object-cover" />
                    <span className="absolute right-2 top-2 flex size-5 items-center justify-center rounded-full bg-[#013626]">
                      <img src={assetUrl("/assets/figma/c7a53.svg")} alt="" className="size-3" />
                    </span>
                    <div className="flex items-center justify-between bg-white px-2.5 py-1.5 text-[11px]">
                      <span className="font-semibold text-[#013626]">{p.label}</span>
                      <span className="text-[#1e4d3b]">Uploaded</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* The FASL Peer Covenant */}
            <section className="rounded-[16px] bg-[#013626] p-5 text-white shadow-xs">
              <div className="flex items-center gap-2">
                <img src={assetUrl("/assets/figma/9902c.svg")} alt="" className="size-5" />
                <div>
                  <h3 className="font-editorial text-[16px] font-bold">The FASL Peer Covenant</h3>
                  <p className="text-[11px] text-[#8cbda6]">ميثاق التداول الآمن في القاهرة الكبرى</p>
                </div>
              </div>
              <div className="mt-3 flex flex-col gap-2.5 text-[12.5px] text-[#d5e5dc]">
                <div className="flex items-start gap-2">
                  <img src={assetUrl("/assets/figma/9b6b6.svg")} alt="" className="mt-0.5 size-3.5 shrink-0" />
                  <p>
                    <strong className="text-white">15-Minute Doorstep Inspection:</strong> Buyer
                    verifies spine, text, and pages in front of our courier before payment settles.
                  </p>
                </div>
                <div className="flex items-start gap-2">
                  <img src={assetUrl("/assets/figma/95558.svg")} alt="" className="mt-0.5 size-3.5 shrink-0" />
                  <p>
                    <strong className="text-white">Instant Seller Escrow:</strong> Payout
                    transferred to your Egyptian bank or InstaPay within 60 minutes of delivery.
                  </p>
                </div>
              </div>
              <div className="mt-3 flex items-center justify-between border-t border-white/15 pt-2.5 text-[11.5px] text-[#8cbda6]">
                <span>Pickup Hub: Dokki / Cairo Univ Zone</span>
                <span className="font-bold text-[#fdbf40]">Dispatches &lt; 24h</span>
              </div>
            </section>

            {/* Demand Forecast */}
            <section className="rounded-[16px] bg-white p-5 shadow-xs ring-1 ring-[#e6e2d9]">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-[0.6px] text-[#717974]">
                  DEMAND FORECAST
                </span>
                <span className="rounded-full bg-[#bbeed5] px-2.5 py-0.5 text-[11px] font-bold text-[#013626]">
                  High Velocity
                </span>
              </div>
              <p className="font-editorial mt-2 text-[19px] font-bold text-[#013626]">
                18 Active Cairo Readers
              </p>
              <p className="text-[12px] text-[#414944]">
                Have this title in their FASL Wishlist (Ain Shams, Cairo Univ, &amp; AUC Campuses).
              </p>
              <div className="mt-4 grid grid-cols-5 items-end gap-2 h-14">
                <div className="h-4 rounded bg-[#ece8df]" />
                <div className="h-6 rounded bg-[#ece8df]" />
                <div className="h-8 rounded bg-[#ece8df]" />
                <div className="h-11 rounded bg-[#7c5800]" />
                <div className="h-14 rounded bg-[#013626]" />
              </div>
              <div className="mt-1.5 flex justify-between text-[10.5px] text-[#717974]">
                <span>Mon</span>
                <span>Avg Weekday</span>
                <span>Weekend Peak</span>
              </div>
            </section>

            {/* Ready to circulate */}
            <section className="rounded-[16px] bg-white p-5 shadow-xs ring-1 ring-[#e6e2d9]">
              <div className="flex items-center justify-between text-[12.5px]">
                <span className="font-bold text-[#013626]">Ready to circulate?</span>
                <span className="font-mono text-[#717974]">Listing #EGY-8842</span>
              </div>

              <button
                type="submit"
                className="mt-3 flex h-[46px] w-full items-center justify-center gap-2 rounded-[10px] bg-[#013626] text-[15px] font-semibold text-white transition hover:bg-[#1e4d3b]"
              >
                <img src={assetUrl("/assets/figma/4b609.svg")} alt="" className="size-4" />
                <span>Publish Book Listing · نشر الكتاب</span>
              </button>

              <div className="mt-2.5 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => showToast('Draft saved locally')}
                  className="inline-flex h-[40px] items-center justify-center gap-1.5 rounded-[8px] bg-[#f7f3ea] text-[13px] font-semibold text-[#013626]"
                >
                  <img src={assetUrl("/assets/figma/471a8.svg")} alt="" className="size-3.5" />
                  <span>Save Draft</span>
                </button>
                <Link
                  to="/listings"
                  className="inline-flex h-[40px] items-center justify-center rounded-[8px] bg-[#f7f3ea] text-[13px] font-semibold text-[#414944]"
                >
                  Cancel
                </Link>
              </div>
              <p className="mt-3 text-center text-[11px] text-[#717974]">
                By publishing, you agree to the Cairo Literary Commons Guidelines.
              </p>
            </section>
          </div>
        </form>
      </main>

      <StorefrontFooter />
    </div>
  );
}
