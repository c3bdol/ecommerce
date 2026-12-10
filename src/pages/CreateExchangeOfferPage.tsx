import { assetUrl } from '../lib/asset';
import { type FormEvent, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { AccountSubNav } from '../components/AccountSubNav';
import { StorefrontFooter } from '../components/StorefrontFooter';
import { StorefrontHeader } from '../components/StorefrontHeader';
import { useFasl } from '../context/FaslContext';

export function CreateExchangeOfferPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { books, user, proposeExchange } = useFasl();

  const targetId = searchParams.get('target') || 'clrs-algorithms';
  const targetBook = books.find((b) => b.id === targetId) || books[0];

  const ownerId = user.uid || 'u-mohamed';
  const userOwnedBooks = books.filter(
    (b) =>
      b.id !== targetBook.id &&
      b.listingStatus === 'Active' &&
      (b.sellerId === ownerId || (user.handle && b.sellerHandle === user.handle))
  );

  const fallbackPool = books.filter((b) => b.id !== targetBook.id && b.listingStatus === 'Active').slice(0, 3);
  const myShelfBooks = (userOwnedBooks.length > 0 ? userOwnedBooks : fallbackPool).map((b) => ({
    id: b.id,
    title: b.title,
    author: b.author,
    grade: b.conditionGrade,
    tag: b.condition,
    valueEgp: b.priceEgp,
    coverStyle: b.coverStyle,
  }));

  const [selectedBookId, setSelectedBookId] = useState(myShelfBooks[0]?.id || '');
  const [handoverMethod, setHandoverMethod] = useState<'courier' | 'campus'>('courier');
  const [message, setMessage] = useState(
    `Hi ${targetBook.sellerName}, I have a clean copy of ${myShelfBooks[0]?.title || 'my book'} and would love to propose a 1:1 swap for ${targetBook.title}!`
  );
  const [agreed, setAgreed] = useState(true);

  const selectedBook = myShelfBooks.find((b) => b.id === selectedBookId) || myShelfBooks[0];
  const delta = targetBook.priceEgp - selectedBook.valueEgp;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    proposeExchange({
      id: `#EXC-${Math.floor(7730 + Math.random() * 200)}`,
      direction: 'sent',
      status: 'Pending',
      createdAgo: 'Just now',
      expiresIn: 'Auto-expires in 48h:00m',
      peerName: targetBook.sellerName,
      peerHandle: targetBook.sellerHandle,
      peerInitials: targetBook.sellerName.slice(0, 2).toUpperCase(),
      peerAvatarBg: '#ffdea8',
      peerFaculty: targetBook.district,
      peerTrustScore: `★ ${targetBook.sellerRating} (${targetBook.sellerTrades} Swaps)`,
      preference:
        handoverMethod === 'courier'
          ? 'Consolidated FASL Courier Pickup & Swap (25 EGP)'
          : 'Campus / In-Person Meetup (Free)',
      yourBook: {
        title: selectedBook.title,
        author: selectedBook.author,
        grade: selectedBook.grade,
        valueEgp: selectedBook.valueEgp,
        coverStyle: selectedBook.coverStyle,
      },
      peerBook: {
        title: targetBook.title,
        author: targetBook.author,
        grade: targetBook.conditionGrade,
        valueEgp: targetBook.priceEgp,
        coverStyle: targetBook.coverStyle,
      },
      deltaLabel: `${delta >= 0 ? '+' : ''}${delta} EGP (Balanced)`,
      message,
    });
    navigate('/exchanges');
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#f7f3ea]">
      <StorefrontHeader />
      <AccountSubNav />

      <main className="mx-auto w-full max-w-[1280px] flex-1 px-4 py-6 sm:px-8 lg:px-[40px]">
        {/* Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-[12.5px] text-[#717974]">
          <div className="flex items-center gap-2">
            <Link to="/" className="hover:text-[#013626]">
              Home
            </Link>
            <span>/</span>
            <Link to="/browse" className="hover:text-[#013626]">
              Browse Books
            </Link>
            <span>/</span>
            <Link to={`/books/${targetBook.id}`} className="hover:text-[#013626]">
              {targetBook.title}
            </Link>
            <span>/</span>
            <span className="font-semibold text-[#013626]">Propose Exchange</span>
          </div>
          <span className="rounded-full bg-[#ffdea8] px-3 py-1 text-[11.5px] font-bold text-[#6f4e00]">
            Peer Escrow Activated
          </span>
        </div>

        {/* Hero Banner */}
        <section className="mt-4 rounded-[16px] bg-white p-6 shadow-xs ring-1 ring-[#e6e2d9]">
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-[#013626] px-2.5 py-0.5 text-[11px] font-bold text-white">
              FASL 1:1 SWAP PROTOCOL
            </span>
            <span className="text-[12px] text-[#717974]">· Verified Campus Recirculation</span>
          </div>
          <h1 className="font-editorial mt-2 text-[28px] font-bold text-[#013626] sm:text-[32px]">
            Propose a 1:1 Book Exchange · تقديم عرض تبادل كتاب
          </h1>
          <p className="mt-1 text-[14px] text-[#414944]">
            Trade a book from your active shelf for the peer volume below with zero platform
            commission. Escrow locks target item upon validation.
          </p>
        </section>

        <form onSubmit={handleSubmit} className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left 4 Cols: Target Peer Volume */}
          <div className="flex flex-col gap-5 lg:col-span-4">
            <div className="rounded-[16px] bg-white p-5 shadow-xs ring-1 ring-[#e6e2d9]">
              <div className="flex items-center justify-between text-[11.5px] font-bold uppercase">
                <span className="text-[#717974]">TARGET PEER VOLUME (الكتاب المطلوب)</span>
                <span className="rounded-full bg-[#013626] px-2.5 py-0.5 text-white">
                  Swap Target
                </span>
              </div>

              <div className="mt-4 flex gap-4">
                <img
                  src={assetUrl(targetBook.coverImage || '/assets/figma/05d99.png')}
                  alt={targetBook.title}
                  className="h-44 w-32 shrink-0 rounded-[8px] object-cover shadow-sm"
                />
                <div>
                  <span className="rounded-full bg-[#ffdea8] px-2 py-0.5 text-[10.5px] font-bold text-[#6f4e00]">
                    {targetBook.edition.split('·')[0]}
                  </span>
                  <h2 className="font-editorial mt-2 text-[19px] font-bold leading-snug text-[#013626]">
                    {targetBook.title}
                  </h2>
                  <p className="mt-1 text-[12px] text-[#414944]">{targetBook.author}</p>
                  <p className="mt-3 text-[12px] text-[#717974]">
                    Market Benchmark:{' '}
                    <strong className="text-[16px] text-[#013626]">
                      ~{targetBook.priceEgp}.00 EGP
                    </strong>
                  </p>
                </div>
              </div>

              <div className="mt-4 rounded-[10px] bg-[#f7f3ea] p-3.5 text-[12.5px]">
                <div className="flex justify-between font-bold text-[#013626]">
                  <span>INSPECTED CONDITION</span>
                  <span>{targetBook.conditionGrade}</span>
                </div>
                <p className="mt-1 text-[#414944]">{targetBook.conditionNote}</p>
              </div>

              <div className="mt-4 flex items-center justify-between rounded-[10px] bg-[#fdf9f0] p-3 ring-1 ring-[#e6e2d9]">
                <div className="flex items-center gap-2.5">
                  <span className="flex size-9 items-center justify-center rounded-full bg-[#ece8df] text-[12px] font-bold text-[#013626]">
                    AT
                  </span>
                  <div>
                    <p className="text-[13px] font-bold text-[#013626]">
                      {targetBook.sellerName}{' '}
                      <span className="font-normal text-[#717974]">{targetBook.sellerHandle}</span>
                    </p>
                    <p className="text-[11.5px] text-[#414944]">
                      ★ {targetBook.sellerRating} · {targetBook.hub}
                    </p>
                  </div>
                </div>
                <img src={assetUrl("/assets/figma/11500.svg")} alt="" className="size-4" />
              </div>

              <div className="mt-4 rounded-[12px] bg-[#013626] p-4 text-[12px] text-[#d5e5dc]">
                <div className="flex items-center gap-2 font-bold text-white">
                  <img src={assetUrl("/assets/figma/ad968.svg")} alt="" className="size-4" />
                  <span>FASL Escrow Guarantees</span>
                </div>
                <ul className="mt-2 flex flex-col gap-1.5">
                  <li>✓ Both items locked simultaneously in marketplace ledger</li>
                  <li>✓ Mutual physical verification before transaction sign-off</li>
                  <li>✓ Zero platform commission fees on direct peer swaps</li>
                </ul>
              </div>
            </div>

            {/* Value Parity Index */}
            <div className="rounded-[14px] bg-white p-5 shadow-xs ring-1 ring-[#e6e2d9]">
              <div className="flex items-center justify-between">
                <span className="text-[11.5px] font-bold uppercase text-[#717974]">
                  VALUE PARITY INDEX
                </span>
                <span className="rounded-full bg-[#bbeed5] px-2.5 py-0.5 text-[11px] font-bold text-[#013626]">
                  Balanced Trade (88%)
                </span>
              </div>
              <div className="mt-2.5 h-2 w-full rounded-full bg-[#e6e2d9]">
                <div className="h-full w-[88%] rounded-full bg-[#013626]" />
              </div>
              <p className="mt-2 text-[12px] text-[#414944]">
                Exchange liquidity rating is high. Books within 20% estimated delta have a 94%
                acceptance rate in Cairo collegiate hubs.
              </p>
            </div>
          </div>

          {/* Right 8 Cols: 3-Step Form */}
          <div className="flex flex-col gap-6 lg:col-span-8">
            {/* Step 1: Select Book */}
            <section className="rounded-[16px] bg-white p-6 shadow-xs ring-1 ring-[#e6e2d9]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <span className="flex size-7 items-center justify-center rounded-full bg-[#013626] text-[12px] font-bold text-white">
                    1
                  </span>
                  <div>
                    <h2 className="font-editorial text-[20px] font-bold text-[#013626]">
                      Select a Book From Your Active Shelf
                    </h2>
                    <p className="text-[12px] text-[#717974]">اختر كتاباً من رفك المعروض للمبادلة</p>
                  </div>
                </div>
                <Link to="/sell" className="text-[12.5px] font-semibold text-[#1e4d3b] hover:underline">
                  ⊕ List a New Book to Offer
                </Link>
              </div>

              <div className="mt-4 flex flex-col gap-3">
                {myShelfBooks.map((item) => {
                  const selected = selectedBookId === item.id;
                  return (
                    <label
                      key={item.id}
                      className={`flex cursor-pointer items-center justify-between gap-4 rounded-[12px] p-4 transition ${
                        selected
                          ? 'border-2 border-[#013626] bg-[#fdf9f0]'
                          : 'border border-[#e6e2d9] bg-white hover:bg-[#fdf9f0]/60'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <input
                          type="radio"
                          name="offerBook"
                          checked={selected}
                          onChange={() => setSelectedBookId(item.id)}
                          className="mt-1 size-4 accent-[#013626]"
                        />
                        <div>
                          <p className="text-[15px] font-bold text-[#013626]">{item.title}</p>
                          <p className="text-[12.5px] text-[#414944]">{item.author}</p>
                          <div className="mt-1.5 flex flex-wrap gap-2">
                            <span className="rounded-full bg-[#bbeed5] px-2.5 py-0.5 text-[11px] font-bold text-[#013626]">
                              {item.grade}
                            </span>
                            <span className="rounded-full bg-[#ece8df] px-2.5 py-0.5 text-[11px] text-[#414944]">
                              {item.tag}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="text-[15px] font-bold text-[#013626]">~{item.valueEgp}.00 EGP</p>
                        <p className="text-[11px] text-[#717974]">Active on Shelf</p>
                      </div>
                    </label>
                  );
                })}
              </div>
            </section>

            {/* Step 2: Handover Method */}
            <section className="rounded-[16px] bg-white p-6 shadow-xs ring-1 ring-[#e6e2d9]">
              <div className="flex items-center gap-3">
                <span className="flex size-7 items-center justify-center rounded-full bg-[#013626] text-[12px] font-bold text-white">
                  2
                </span>
                <div>
                  <h2 className="font-editorial text-[20px] font-bold text-[#013626]">
                    Proposed Handover Method
                  </h2>
                  <p className="text-[12px] text-[#717974]">طريقة التسليم المقترحة لتبادل الكتب</p>
                </div>
              </div>

              <div className="mt-4 flex flex-col gap-3">
                <label
                  className={`cursor-pointer rounded-[12px] p-4 ${
                    handoverMethod === 'courier'
                      ? 'border-2 border-[#013626] bg-[#fdf9f0]'
                      : 'border border-[#e6e2d9]'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <input
                        type="radio"
                        checked={handoverMethod === 'courier'}
                        onChange={() => setHandoverMethod('courier')}
                        className="size-4 accent-[#013626]"
                      />
                      <span className="font-bold text-[#013626]">
                        Consolidated FASL Courier Pickup &amp; Swap
                      </span>
                      <span className="rounded-full bg-[#fdbf40] px-2 py-0.5 text-[10.5px] font-bold text-[#5e4200]">
                        RECOMMENDED
                      </span>
                    </div>
                    <span className="text-[14px] font-bold text-[#013626]">25.00 EGP / each</span>
                  </div>
                  <p className="mt-1.5 pl-6 text-[12.5px] text-[#414944]">
                    Simultaneous doorstep exchange via marketplace logistics. Both books inspected
                    prior to final physical hand-off. Delivery in 24–48 hrs across Cairo &amp; Giza.
                  </p>
                </label>

                <label
                  className={`cursor-pointer rounded-[12px] p-4 ${
                    handoverMethod === 'campus'
                      ? 'border-2 border-[#013626] bg-[#fdf9f0]'
                      : 'border border-[#e6e2d9]'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <input
                        type="radio"
                        checked={handoverMethod === 'campus'}
                        onChange={() => setHandoverMethod('campus')}
                        className="size-4 accent-[#013626]"
                      />
                      <span className="font-bold text-[#013626]">Campus / In-Person Meetup</span>
                    </div>
                    <span className="text-[14px] font-bold text-[#1e4d3b]">Free · 0.00 EGP</span>
                  </div>
                  <p className="mt-1.5 pl-6 text-[12.5px] text-[#414944]">
                    Direct handoff at verified university safe points: Cairo University Central
                    Library, Ain Shams Main Gate, or AUC New Cairo Student Center.
                  </p>
                </label>
              </div>
            </section>

            {/* Step 3: Personal Message & Submit */}
            <section className="rounded-[16px] bg-white p-6 shadow-xs ring-1 ring-[#e6e2d9]">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="flex size-7 items-center justify-center rounded-full bg-[#013626] text-[12px] font-bold text-white">
                    3
                  </span>
                  <div>
                    <h2 className="font-editorial text-[20px] font-bold text-[#013626]">
                      Personal Message to {targetBook.sellerName.split(' ')[0]} (Optional)
                    </h2>
                    <p className="text-[12px] text-[#717974]">رسالة خاصة لصاحب الكتاب لتعزيز فرص القبول</p>
                  </div>
                </div>
                <span className="text-[12px] text-[#717974]">{message.length} / 300</span>
              </div>

              <textarea
                rows={3}
                maxLength={300}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="mt-4 w-full rounded-[10px] border border-[#e6e2d9] bg-[#fdf9f0] p-3.5 text-[13.5px]"
              />

              <label className="mt-4 flex items-start gap-2.5 text-[12.5px] text-[#414944]">
                <input
                  type="checkbox"
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  required
                  className="mt-0.5 size-4 accent-[#013626]"
                />
                <span>
                  I understand that upon submitting this offer, my selected book will be marked{' '}
                  <strong>[IN EXCHANGE]</strong> and reserved for <strong>48 hours</strong> pending{' '}
                  {targetBook.sellerName.split(' ')[0]}&apos;s decision.
                </span>
              </label>

              <div className="mt-5 flex flex-wrap items-center justify-end gap-4">
                <Link to="/exchanges" className="text-[13.5px] font-semibold text-[#414944]">
                  Cancel &amp; Return
                </Link>
                <button
                  type="submit"
                  className="inline-flex h-[46px] items-center gap-2 rounded-[10px] bg-[#013626] px-6 text-[14.5px] font-semibold text-white hover:bg-[#1e4d3b]"
                >
                  <span>⇄ Submit 1:1 Exchange Offer · إرسال عرض التبادل</span>
                </button>
              </div>
            </section>
          </div>
        </form>
      </main>

      <StorefrontFooter />
    </div>
  );
}
