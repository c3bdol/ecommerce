import { assetUrl } from '../lib/asset';
import { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { AccountSubNav } from '../components/AccountSubNav';
import { BookCoverArt } from '../components/BookCoverArt';
import { StorefrontFooter } from '../components/StorefrontFooter';
import { StorefrontHeader } from '../components/StorefrontHeader';
import { useFasl } from '../context/FaslContext';
import { getT } from '../i18n/translations';

export function ProfilePage() {
  const { user, authLoading, updateUser, books, orders, exchangeOffers, language, showToast } =
    useFasl();
  const t = getT(language);
  const [editingProfile, setEditingProfile] = useState(false);
  const [bioDraft, setBioDraft] = useState(user.bio);
  const [addressDraft, setAddressDraft] = useState(user.streetAddress);
  const [editingAddress, setEditingAddress] = useState(false);

  if (authLoading) {
    return (
      <div className="flex min-h-screen flex-col bg-[#f7f3ea]">
        <StorefrontHeader />
        <main className="mx-auto flex w-full max-w-[1280px] flex-1 items-center justify-center px-4 py-16">
          <div className="rounded-[16px] bg-white px-8 py-6 text-center shadow-xs ring-1 ring-[#e6e2d9]">
            <p className="font-editorial text-[18px] font-bold text-[#013626]">
              Verifying your FASL session...
            </p>
          </div>
        </main>
        <StorefrontFooter />
      </div>
    );
  }

  if (!user.isSignedIn) {
    return <Navigate to="/login" replace />;
  }

  const ownerId = user.uid || 'u-mohamed';
  const ownedBooks = books.filter(
    (b) => b.sellerId === ownerId || (user.handle && b.sellerHandle === user.handle)
  );
  const featuredCirculating = ownedBooks[0] || books[0];
  const userOrders = orders.filter(
    (o) => o.buyerName.toLowerCase() === user.name.toLowerCase()
  );
  const latestOrder = userOrders[0];
  const pendingOffers = exchangeOffers.filter((e) => e.status === 'Pending');

  return (
    <div className="flex min-h-screen flex-col bg-[#f7f3ea]">
      <StorefrontHeader />
      <AccountSubNav />

      <main className="mx-auto w-full max-w-[1280px] flex-1 px-4 py-7 sm:px-8 lg:px-[40px]">
        {/* Trust Tier Banner */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-[14px] bg-[#eefaf3] px-5 py-3.5 ring-1 ring-[#bbeed5]">
          <div className="flex items-center gap-3">
            <div className="flex size-9 items-center justify-center rounded-full bg-white shadow-xs">
              <img src={assetUrl("/assets/figma/be841.svg")} alt="" className="size-4" />
            </div>
            <div>
              <p className="text-[14px] font-bold text-[#013626]">
                Community Trust Tier: Scholar Exchanger
              </p>
              <p className="text-[12px] text-[#414944]">
                Cairo &amp; Giza Academic Ring Verified · Instant swap settlement enabled
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#bbeed5] px-3 py-1 text-[12px] font-bold text-[#013626]">
            <img src={assetUrl("/assets/figma/924d6.svg")} alt="" className="size-3.5" />
            Instant Courier Pass
          </span>
        </div>

        {/* Main 2-Col Profile Bento */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Column: Reader Identity & Circulation Badges */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            <div className="rounded-[16px] bg-white p-6 shadow-xs ring-1 ring-[#e6e2d9]">
              <div className="flex items-center gap-4">
                <div className="relative shrink-0">
                  <img
                    src={assetUrl(user.avatar || '/assets/figma/0c421.png')}
                    alt={user.name}
                    referrerPolicy="no-referrer"
                    className="size-[76px] rounded-full object-cover ring-2 ring-[#1e4d3b]"
                  />
                  <span className="absolute -bottom-1 -right-1 flex size-6 items-center justify-center rounded-full bg-[#7c5800] shadow-xs">
                    <img src={assetUrl("/assets/figma/92769.svg")} alt="" className="size-3.5" />
                  </span>
                </div>

                <div>
                  <h1 className="font-editorial text-[24px] font-bold text-[#013626]">
                    {user.name}
                  </h1>
                  <p className="text-[14px] font-semibold text-[#414944]">
                    {user.arabicName || user.handle}
                  </p>
                  <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-[#bbeed5] px-2.5 py-0.5 text-[11px] font-bold text-[#013626]">
                    <img src={assetUrl("/assets/figma/11331.svg")} alt="" className="size-3" />
                    {user.university}
                  </span>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between border-y border-[#e6e2d9] py-2.5 text-[12.5px]">
                <span className="flex items-center gap-1 font-semibold text-[#013626]">
                  <img src={assetUrl("/assets/figma/631ec.svg")} alt="" className="size-3.5" />
                  ★ 4.9 <span className="font-normal text-[#717974]">(24 recirculations)</span>
                </span>
                <span className="flex items-center gap-1 text-[#414944]">
                  <img src={assetUrl("/assets/figma/4f045.svg")} alt="" className="size-3.5" />
                  100% response rate
                </span>
              </div>

              {/* Stats */}
              <div className="mt-4 grid grid-cols-3 gap-3 text-center">
                <div className="rounded-[10px] bg-[#f7f3ea] py-3">
                  <p className="text-[20px] font-bold text-[#013626]">6</p>
                  <p className="text-[11.5px] text-[#414944]">Active Books</p>
                </div>
                <div className="rounded-[10px] bg-[#f7f3ea] py-3">
                  <p className="text-[20px] font-bold text-[#013626]">8</p>
                  <p className="text-[11.5px] text-[#414944]">Purchased</p>
                </div>
                <div className="rounded-[10px] bg-[#f7f3ea] py-3">
                  <p className="text-[20px] font-bold text-[#7c5800]">14</p>
                  <p className="text-[11.5px] text-[#414944]">Swaps Done</p>
                </div>
              </div>

              {editingProfile ? (
                <div className="mt-4">
                  <textarea
                    rows={3}
                    value={bioDraft}
                    onChange={(e) => setBioDraft(e.target.value)}
                    className="w-full rounded-[8px] border border-[#e6e2d9] bg-[#fdf9f0] p-2.5 text-[13px]"
                  />
                  <div className="mt-2 flex gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        updateUser({ bio: bioDraft });
                        setEditingProfile(false);
                      }}
                      className="rounded-[8px] bg-[#1e4d3b] px-3 py-1.5 text-[12px] font-semibold text-white"
                    >
                      <span>{t.saveBio}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingProfile(false)}
                      className="rounded-[8px] bg-[#ece8df] px-3 py-1.5 text-[12px] font-medium"
                    >
                      {t.cancel}
                    </button>
                  </div>
                </div>
              ) : (
                <p className="mt-4 text-[13px] leading-[20px] text-[#414944]">{user.bio}</p>
              )}

              {/* Verified Credentials */}
              <div className="mt-5">
                <p className="text-[11px] font-bold uppercase tracking-[0.6px] text-[#717974]">
                  VERIFIED CREDENTIALS
                </p>
                <div className="mt-2 flex flex-col gap-2">
                  <div className="flex items-center justify-between rounded-[8px] bg-[#f7f3ea] px-3 py-2.5">
                    <div className="flex items-center gap-2.5">
                      <img src={assetUrl("/assets/figma/13ea6.svg")} alt="" className="size-4" />
                      <div>
                        <p className="text-[13px] font-semibold text-[#013626]">{user.email}</p>
                        <p className="text-[11px] text-[#717974]">University domain confirmed</p>
                      </div>
                    </div>
                    <img src={assetUrl("/assets/figma/62ee6.svg")} alt="" className="h-4 w-3" />
                  </div>
                  <div className="flex items-center justify-between rounded-[8px] bg-[#f7f3ea] px-3 py-2.5">
                    <div className="flex items-center gap-2.5">
                      <img src={assetUrl("/assets/figma/691a6.svg")} alt="" className="size-4" />
                      <div>
                        <p className="text-[13px] font-semibold text-[#013626]">
                          {user.phone || 'Not provided yet'}
                        </p>
                        <p className="text-[11px] text-[#717974]">WhatsApp courier contact</p>
                      </div>
                    </div>
                    <img src={assetUrl("/assets/figma/62ee6.svg")} alt="" className="h-4 w-3" />
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setBioDraft(user.bio);
                  setEditingProfile((v) => !v);
                }}
                className="mt-4 flex h-[40px] w-full items-center justify-center gap-2 rounded-[10px] bg-[#ece8df] text-[13.5px] font-semibold text-[#013626] hover:bg-[#e1dcd0]"
              >
                <img src={assetUrl("/assets/figma/99017.svg")} alt="" className="size-3.5" />
                <span>{t.editProfileDetails}</span>
              </button>
            </div>

            {/* Circulation Badges */}
            <div className="rounded-[16px] bg-white p-5 shadow-xs ring-1 ring-[#e6e2d9]">
              <div className="flex items-center justify-between">
                <h2 className="font-editorial text-[17px] font-bold text-[#013626]">
                  Circulation Badges
                </h2>
                <span className="text-[12px] font-semibold text-[#7c5800]">Level 3 Bibliophile</span>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f1eee5] px-3 py-1.5 text-[12px] font-semibold text-[#013626]">
                  <img src={assetUrl("/assets/figma/3d6bb.svg")} alt="" className="size-3.5" />
                  Heritage Preserver
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f1eee5] px-3 py-1.5 text-[12px] font-semibold text-[#013626]">
                  <img src={assetUrl("/assets/figma/3d2d1.svg")} alt="" className="size-3.5" />
                  10+ Cairo Swaps
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f1eee5] px-3 py-1.5 text-[12px] font-semibold text-[#013626]">
                  <img src={assetUrl("/assets/figma/47fe9.svg")} alt="" className="size-3.5" />
                  Impeccable Packaging
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Page Credit Ledger + Delivery Hub + Live Activity */}
          <div className="flex flex-col gap-5 lg:col-span-7">
            {/* Page Credit Ledger */}
            <section
              id="credits"
              className="flex flex-col justify-between gap-4 rounded-[16px] bg-[#013626] p-6 text-white shadow-sm sm:flex-row sm:items-center"
            >
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.8px] text-[#8cbda6]">
                  FASL PAGE CREDIT LEDGER
                </p>
                <div className="mt-2 flex items-center gap-3">
                  <img src={assetUrl("/assets/figma/e7dbb.svg")} alt="" className="size-10" />
                  <div>
                    <p className="text-[28px] font-bold leading-none">
                      {user.pageCredits}{' '}
                      <span className="text-[15px] font-medium text-[#d5e5dc]">
                        Credits Available
                      </span>
                    </p>
                    <p className="mt-1 text-[12px] text-[#8cbda6]">
                      Equivalent value: ~{user.pageCredits} EGP in platform swap redemption
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Link
                  to="/cart"
                  className="inline-flex items-center gap-1.5 rounded-[10px] bg-[#fdbf40] px-4 py-2.5 text-[13px] font-bold text-[#5e4200] hover:brightness-105"
                >
                  <img src={assetUrl("/assets/figma/dfa10.svg")} alt="" className="size-4" />
                  <span>Redeem Credits</span>
                </Link>
                <Link
                  to="/sell"
                  className="rounded-[10px] bg-[#1e4d3b] px-4 py-2.5 text-[13px] font-semibold text-white hover:bg-[#27614b]"
                >
                  How to Earn
                </Link>
              </div>
            </section>

            {/* Default Delivery Hub */}
            <section className="rounded-[16px] bg-white p-5 shadow-xs ring-1 ring-[#e6e2d9]">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <img src={assetUrl("/assets/figma/a7a3c.svg")} alt="" className="size-4" />
                  <h2 className="font-editorial text-[17px] font-bold text-[#013626]">
                    Default Delivery Hub
                  </h2>
                </div>
                <span className="rounded-full bg-[#bbeed5] px-2.5 py-0.5 text-[11px] font-bold text-[#013626]">
                  Primary Residence
                </span>
              </div>

              <div className="mt-3 rounded-[12px] bg-[#f7f3ea] p-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-[14px] font-bold text-[#013626]">
                      {user.name} · ({user.phone})
                    </p>
                    {editingAddress ? (
                      <div className="mt-2 flex gap-2">
                        <input
                          type="text"
                          value={addressDraft}
                          onChange={(e) => setAddressDraft(e.target.value)}
                          className="rounded-[6px] border border-[#e6e2d9] bg-white px-2.5 py-1 text-[13px]"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            updateUser({ streetAddress: addressDraft });
                            setEditingAddress(false);
                          }}
                          className="rounded-[6px] bg-[#013626] px-2.5 py-1 text-[12px] font-semibold text-white"
                        >
                          Save
                        </button>
                      </div>
                    ) : (
                      <>
                        <p className="mt-1 text-[13px] text-[#414944]">{user.streetAddress}</p>
                        <p className="text-[13px] text-[#414944]">
                          Maadi, Cairo Governorate — 11728
                        </p>
                      </>
                    )}
                    <p className="mt-2 flex items-center gap-1.5 text-[12px] text-[#7c5800]">
                      <img src={assetUrl("/assets/figma/85ab1.svg")} alt="" className="size-3.5" />
                      <span>Courier Instruction: &ldquo;{user.courierNote}&rdquo;</span>
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setEditingAddress((v) => !v)}
                      className="rounded-[8px] bg-white px-3 py-1.5 text-[12.5px] font-semibold text-[#013626] ring-1 ring-[#e6e2d9]"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => showToast('Secondary campus hub address drawer ready')}
                      className="inline-flex items-center gap-1 rounded-[8px] bg-[#013626] px-3 py-1.5 text-[12.5px] font-semibold text-white"
                    >
                      <img src={assetUrl("/assets/figma/12237.svg")} alt="" className="size-3" />
                      <span>New Address</span>
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* Live Reader Activity */}
            <section>
              <div className="flex items-center justify-between">
                <h2 className="font-editorial text-[20px] font-bold text-[#013626]">
                  Live Reader Activity
                </h2>
                <span className="text-[12px] text-[#717974]">Synced with Greater Cairo Hub</span>
              </div>

              <div className="mt-3 grid grid-cols-1 gap-4 md:grid-cols-3">
                {/* Order Card */}
                <div className="flex flex-col justify-between rounded-[14px] bg-white p-4 shadow-xs ring-1 ring-[#e6e2d9]">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="rounded-full bg-[#bbeed5] px-2.5 py-0.5 text-[11px] font-bold text-[#013626]">
                        {latestOrder ? latestOrder.status : 'No Active Orders'}
                      </span>
                      <img src={assetUrl("/assets/figma/5fe59.svg")} alt="" className="h-3.5 w-4.5" />
                    </div>
                    <h3 className="mt-3 text-[16px] font-bold text-[#013626]">
                      {latestOrder ? `Order ${latestOrder.id}` : 'No Recent Orders'}
                    </h3>
                    <p className="mt-1 text-[12.5px] text-[#414944]">
                      {latestOrder
                        ? `${latestOrder.items[0]?.title || 'Book Order'} (${latestOrder.items.length} ${
                            latestOrder.items.length === 1 ? 'item' : 'items'
                          })`
                        : 'Browse the catalog to place your first order.'}
                    </p>
                    <p className="mt-2 flex items-center gap-1 text-[11.5px] text-[#7c5800]">
                      <img src={assetUrl("/assets/figma/bf130.svg")} alt="" className="size-3" />
                      <span>{latestOrder ? latestOrder.etaText : '15-min doorstep inspection'}</span>
                    </p>
                  </div>
                  <Link
                    to={latestOrder ? `/orders/${latestOrder.id.replace('#', '')}` : '/orders'}
                    className="mt-4 inline-flex items-center justify-center gap-1.5 rounded-[8px] bg-[#013626] py-2 text-[12.5px] font-semibold text-white"
                  >
                    <span>{latestOrder ? 'Track Delivery' : 'View Orders'}</span>
                    <img src={assetUrl("/assets/figma/28520.svg")} alt="" className="size-2.5" />
                  </Link>
                </div>

                {/* Listings Card */}
                <div className="flex flex-col justify-between rounded-[14px] bg-white p-4 shadow-xs ring-1 ring-[#e6e2d9]">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="rounded-full bg-[#ece8df] px-2.5 py-0.5 text-[11px] font-bold text-[#013626]">
                        {ownedBooks.length} {ownedBooks.length === 1 ? 'Book' : 'Books'}
                      </span>
                      <img src={assetUrl("/assets/figma/c5bbc.svg")} alt="" className="size-4" />
                    </div>
                    <h3 className="mt-3 text-[16px] font-bold text-[#013626]">My Active Listings</h3>
                    <p className="mt-1 text-[12.5px] text-[#414944]">
                      {ownedBooks.filter((b) => b.listingStatus === 'Active').length} Active ·{' '}
                      {ownedBooks.filter((b) => b.listingStatus === 'In Exchange').length} In Swap ·{' '}
                      {ownedBooks.filter((b) => b.listingStatus === 'Sold').length} Sold
                    </p>
                    <p className="mt-2 flex items-center gap-1 text-[11.5px] text-[#414944]">
                      <img src={assetUrl("/assets/figma/f5f81.svg")} alt="" className="size-3" />
                      <span>
                        {ownedBooks.reduce((s, b) => s + (b.views || 0), 0)} total shelf views
                      </span>
                    </p>
                  </div>
                  <Link
                    to="/listings"
                    className="mt-4 inline-flex items-center justify-center gap-1.5 rounded-[8px] bg-[#f7f3ea] py-2 text-[12.5px] font-semibold text-[#013626] ring-1 ring-[#e6e2d9]"
                  >
                    <span>Manage Listings</span>
                    <img src={assetUrl("/assets/figma/0b942.svg")} alt="" className="size-2.5" />
                  </Link>
                </div>

                {/* Exchange Offers Card */}
                <div className="flex flex-col justify-between rounded-[14px] bg-white p-4 shadow-xs ring-1 ring-[#e6e2d9]">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="rounded-full bg-[#ffdea8] px-2.5 py-0.5 text-[11px] font-bold text-[#6f4e00]">
                        {pendingOffers.length} Awaiting Review
                      </span>
                      <img src={assetUrl("/assets/figma/01f93.svg")} alt="" className="size-4" />
                    </div>
                    <h3 className="mt-3 text-[16px] font-bold text-[#013626]">Exchange Offers</h3>
                    <p className="mt-1 text-[12.5px] text-[#414944]">
                      Sarah M. proposed trade for Pragmatic Programmer
                    </p>
                    <p className="mt-2 flex items-center gap-1 text-[11.5px] text-red-700">
                      <img src={assetUrl("/assets/figma/4ce21.svg")} alt="" className="size-3" />
                      <span>Offer expires in 18 hrs</span>
                    </p>
                  </div>
                  <Link
                    to="/exchanges"
                    className="mt-4 inline-flex items-center justify-center gap-1.5 rounded-[8px] bg-[#fdbf40] py-2 text-[12.5px] font-bold text-[#5e4200]"
                  >
                    <span>Review Offers</span>
                    <img src={assetUrl("/assets/figma/89b2a.svg")} alt="" className="size-2.5" />
                  </Link>
                </div>
              </div>
            </section>

            {/* Currently Circulating */}
            <section className="rounded-[16px] bg-white p-5 shadow-xs ring-1 ring-[#e6e2d9]">
              <div className="flex items-center justify-between">
                <h2 className="font-editorial text-[17px] font-bold text-[#013626]">
                  Currently circulating from {user.name.split(' ')[0]}&apos;s shelf
                </h2>
                <Link to="/listings" className="text-[12.5px] font-semibold text-[#1e4d3b] hover:underline">
                  View public shelf →
                </Link>
              </div>

              <div className="mt-4 flex flex-col items-start justify-between gap-4 rounded-[12px] bg-[#f7f3ea] p-4 sm:flex-row sm:items-center">
                <div className="flex items-center gap-4">
                  <BookCoverArt
                    title={featuredCirculating.title}
                    arabicTitle={featuredCirculating.arabicTitle}
                    author={featuredCirculating.author}
                    coverStyle="emerald"
                    compact
                    className="h-[92px] w-[72px] shrink-0"
                  />
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-[#bbeed5] px-2 py-0.5 text-[11px] font-bold text-[#013626]">
                        Like New
                      </span>
                      <span className="rounded-full bg-[#ffdea8] px-2 py-0.5 text-[11px] font-bold text-[#6f4e00]">
                        Available for Swap
                      </span>
                    </div>
                    <h3 className="font-editorial mt-1.5 text-[17px] font-bold text-[#013626]">
                      {featuredCirculating.title}{' '}
                      {featuredCirculating.arabicTitle ? `(${featuredCirculating.arabicTitle})` : ''}
                    </h3>
                    <p className="text-[12.5px] text-[#414944]">
                      {featuredCirculating.conditionNote}
                    </p>
                    <p className="mt-1.5 text-[15px] font-bold text-[#013626]">
                      {featuredCirculating.priceEgp} EGP{' '}
                      <span className="text-[12px] font-normal text-[#717974]">
                        or {featuredCirculating.pageCredits} Page Credits
                      </span>
                    </p>
                  </div>
                </div>

                <Link
                  to="/listings"
                  className="shrink-0 rounded-[8px] bg-[#013626] px-4 py-2 text-[13px] font-semibold text-white"
                >
                  Manage Listing
                </Link>
              </div>
            </section>
          </div>
        </div>
      </main>

      <StorefrontFooter />
    </div>
  );
}
