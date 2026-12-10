import { assetUrl } from '../lib/asset';
import { type FormEvent, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { StorefrontFooter } from '../components/StorefrontFooter';
import { StorefrontHeader } from '../components/StorefrontHeader';
import { useFasl } from '../context/FaslContext';
import { getT } from '../i18n/translations';
import type { PaymentMethodType, ShippingCarrierType } from '../types/fasl';

export function CheckoutPage() {
  const navigate = useNavigate();
  const {
    cart,
    user,
    addresses,
    usePageCredits,
    setUsePageCredits,
    voucherApplied,
    placeOrder,
    language,
  } = useFasl();
  const t = getT(language);

  const [fullName, setFullName] = useState(user.name);
  const [studentId, setStudentId] = useState(user.studentId);
  const [phone, setPhone] = useState(user.phone || '010 1234 5678');
  const [governorate, setGovernorate] = useState(user.governorate);
  const [district, setDistrict] = useState(user.district);
  const [street, setStreet] = useState(user.streetAddress);
  const [landmark, setLandmark] = useState(user.landmark);
  const [instructions, setInstructions] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodType>('Cash on Delivery (COD)');
  const [carrier, setCarrier] = useState<ShippingCarrierType>('Bosta');
  const [covenant1, setCovenant1] = useState(true);
  const [covenant2, setCovenant2] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const subtotal = cart.reduce((s, c) => s + c.book.priceEgp * c.quantity, 0);
  const courierFee = cart.length > 0 ? 45 : 0;
  const academicDiscount = voucherApplied ? Math.round(subtotal * 0.1) : 0;
  const creditDiscount = !voucherApplied && usePageCredits ? Math.min(40, user.pageCredits) : 0;
  const totalDue = Math.max(0, subtotal + courierFee - academicDiscount - creditDiscount);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (submitting || cart.length === 0 || !covenant1 || !covenant2) return;
    setSubmitting(true);
    const order = placeOrder({
      name: fullName,
      district,
      governorate,
      streetAddress: street,
      paymentMethod,
      carrier,
    });
    const cleanId = order.id.replace('#', '');
    navigate(`/orders/${cleanId}`);
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#f7f3ea]">
      <StorefrontHeader />

      <main className="mx-auto w-full max-w-[1280px] flex-1 px-4 py-8 sm:px-8 lg:px-[40px]">
        {/* Header & 3-Step Indicator */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.6px] text-[#7c5800]">
              <img src={assetUrl("/assets/figma/88a3e.svg")} alt="" className="size-4" />
              <span>DOORSTEP COVENANT PROTOCOL · CAIRO &amp; GIZA HUBS</span>
            </div>
            <h1 className="font-editorial mt-1 text-[30px] font-bold text-[#013626]">
              {t.checkoutTitle}
            </h1>
          </div>

          <div className="flex items-center gap-2 text-[12.5px] font-semibold">
            <Link
              to="/cart"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#f1eee5] px-3 py-1.5 text-[#013626]"
            >
              <img src={assetUrl("/assets/figma/c7a53.svg")} alt="" className="size-4" />
              <span>1. Cart</span>
            </Link>
            <span className="text-[#717974]">/</span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#013626] px-3.5 py-1.5 text-white">
              <span>2</span>
              <span>Delivery &amp; Covenant</span>
            </span>
            <span className="text-[#717974]">/</span>
            <span className="rounded-full bg-[#ece8df] px-3 py-1.5 text-[#717974]">
              3. Confirmation
            </span>
          </div>
        </div>

        {/* Pilot Banner */}
        <div className="mt-5 flex items-start gap-3 rounded-[12px] bg-[#f1eee5] p-4 shadow-xs">
          <img src={assetUrl("/assets/figma/89bae.svg")} alt="" className="mt-0.5 size-6 shrink-0" />
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <p className="text-[14px] font-bold text-[#013626]">
                Peer Doorstep Inspection Guaranteed
              </p>
              <span className="rounded-full bg-[#fdbf40] px-2.5 py-0.5 text-[11px] font-bold text-[#5e4200]">
                Greater Cairo MVP
              </span>
            </div>
            <p className="mt-1 text-[13px] text-[#414944]">
              You only pay upon delivery. As part of the FASL Literary Covenant, your Cairo courier
              will wait 15 minutes while you examine the book binding, edition notes, and page
              integrity prior to cash exchange or Instapay confirmation.
            </p>
          </div>
        </div>

        {cart.length === 0 ? (
          <div className="mt-8 rounded-[16px] bg-white p-10 text-center shadow-xs ring-1 ring-[#e6e2d9]">
            <h2 className="font-editorial text-[22px] font-bold text-[#013626]">
              Your cart is empty
            </h2>
            <p className="mt-2 text-[14px] text-[#414944]">
              Add at least one book from the catalog before proceeding to checkout.
            </p>
            <Link
              to="/browse"
              className="mt-5 inline-flex rounded-[10px] bg-[#1e4d3b] px-6 py-2.5 text-[14px] font-semibold text-white"
            >
              Browse Catalog →
            </Link>
          </div>
        ) : (
        <form onSubmit={handleSubmit} className="mt-7 grid grid-cols-1 gap-7 lg:grid-cols-12">
          {/* Left 4 Sections */}
          <div className="flex flex-col gap-6 lg:col-span-8">
            {/* 1. Recipient Information */}
            <section className="rounded-[16px] bg-white p-6 shadow-xs ring-1 ring-[#e6e2d9]">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex size-9 items-center justify-center rounded-full bg-[#f7f3ea]">
                    <img src={assetUrl("/assets/figma/406f8.svg")} alt="" className="size-4" />
                  </div>
                  <div>
                    <h2 className="font-editorial text-[19px] font-bold text-[#013626]">
                      {t.recipientInfo}
                    </h2>
                    <p className="text-[12px] text-[#717974]">Academic Recirculation Member record</p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f1eee5] px-3 py-1 text-[12px] font-semibold text-[#013626]">
                  <img src={assetUrl("/assets/figma/c3b6d.svg")} alt="" className="size-3.5" />
                  Verified Student
                </span>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-[12.5px] font-semibold text-[#013626]">
                    Full Legal Name
                  </label>
                  <div className="relative mt-1.5">
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      required
                      className="h-[44px] w-full rounded-[8px] border border-[#e6e2d9] bg-[#fdf9f0] px-3 pr-9 text-[14px]"
                    />
                    <img
                      src={assetUrl("/assets/figma/50dc1.svg")}
                      alt=""
                      className="absolute right-3 top-3.5 h-[15.75px] w-[12px]"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[12.5px] font-semibold text-[#013626]">
                    Student / Academic UID
                  </label>
                  <div className="relative mt-1.5">
                    <input
                      type="text"
                      value={studentId}
                      onChange={(e) => setStudentId(e.target.value)}
                      className="h-[44px] w-full rounded-[8px] border border-[#e6e2d9] bg-[#fdf9f0] px-3 pr-9 text-[14px]"
                    />
                    <img
                      src={assetUrl("/assets/figma/5dd3f.svg")}
                      alt=""
                      className="absolute right-3 top-3.5 size-[15px]"
                    />
                  </div>
                </div>

                <div className="sm:col-span-2">
                  <label className="text-[12.5px] font-semibold text-[#013626]">
                    Mobile Number (Instapay &amp; Courier WhatsApp)
                  </label>
                  <div className="mt-1.5 flex h-[44px] items-center rounded-[8px] border border-[#e6e2d9] bg-[#fdf9f0] px-3">
                    <span className="mr-3 border-r border-[#e6e2d9] pr-3 text-[13.5px] font-semibold text-[#013626]">
                      🇪🇬 +20
                    </span>
                    <input
                      type="text"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      required
                      className="w-full bg-transparent text-[14px] focus:outline-none"
                    />
                  </div>
                  <p className="mt-1.5 text-[11.5px] text-[#717974]">
                    Courier dispatches an automated SMS/WhatsApp link 30 minutes before arrival.
                  </p>
                </div>
              </div>
            </section>

            {/* 2. Cairo / Giza Delivery Destination */}
            <section className="rounded-[16px] bg-white p-6 shadow-xs ring-1 ring-[#e6e2d9]">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex size-9 items-center justify-center rounded-full bg-[#f7f3ea]">
                    <img src={assetUrl("/assets/figma/58ab5.svg")} alt="" className="size-4" />
                  </div>
                  <div>
                    <h2 className="font-editorial text-[19px] font-bold text-[#013626]">
                      2. Cairo / Giza Delivery Destination
                    </h2>
                    <p className="text-[12px] text-[#717974]">Handled by FASL vetted literary couriers</p>
                  </div>
                </div>
                <span className="rounded-full bg-[#bbeed5] px-3 py-1 text-[12px] font-semibold text-[#013626]">
                  Zone A (Next-day)
                </span>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-[12.5px] font-semibold text-[#013626]">Governorate</label>
                  <select
                    value={governorate}
                    onChange={(e) => setGovernorate(e.target.value)}
                    className="mt-1.5 h-[44px] w-full rounded-[8px] border border-[#e6e2d9] bg-[#fdf9f0] px-3 text-[14px]"
                  >
                    <option>Cairo (القاهرة)</option>
                    <option>Giza (الجيزة)</option>
                    <option>Alexandria (الإسكندرية)</option>
                  </select>
                </div>

                <div>
                  <label className="text-[12.5px] font-semibold text-[#013626]">
                    District / Neighborhood
                  </label>
                  <select
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    className="mt-1.5 h-[44px] w-full rounded-[8px] border border-[#e6e2d9] bg-[#fdf9f0] px-3 text-[14px]"
                  >
                    <option>Maadi / Degla (المعادي - دجلة)</option>
                    <option>Dokki / Mohandessin (الدقي)</option>
                    <option>Zamalek (الزمالك)</option>
                    <option>Nasr City / Abbasiya (مدينة نصر)</option>
                    <option>New Cairo / 5th Settlement (التجمع الخامس)</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="text-[12.5px] font-semibold text-[#013626]">
                    Street Address, Building &amp; Apartment
                  </label>
                  <input
                    type="text"
                    value={street}
                    onChange={(e) => setStreet(e.target.value)}
                    required
                    className="mt-1.5 h-[44px] w-full rounded-[8px] border border-[#e6e2d9] bg-[#fdf9f0] px-3 text-[14px]"
                  />
                </div>

                <div>
                  <label className="text-[12.5px] font-semibold text-[#013626]">
                    Prominent Landmark
                  </label>
                  <input
                    type="text"
                    value={landmark}
                    onChange={(e) => setLandmark(e.target.value)}
                    className="mt-1.5 h-[44px] w-full rounded-[8px] border border-[#e6e2d9] bg-[#fdf9f0] px-3 text-[14px]"
                  />
                </div>

                <div>
                  <label className="text-[12.5px] font-semibold text-[#013626]">
                    Courier Delivery Instructions (Optional)
                  </label>
                  <input
                    type="text"
                    value={instructions}
                    onChange={(e) => setInstructions(e.target.value)}
                    placeholder="e.g. Ring Apt 4B buzzer or leave with Bawwab"
                    className="mt-1.5 h-[44px] w-full rounded-[8px] border border-[#e6e2d9] bg-[#fdf9f0] px-3 text-[14px]"
                  />
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-[10px] bg-[#f7f3ea] px-4 py-2.5 text-[12.5px] font-medium text-[#013626]">
                <div className="flex items-center gap-2">
                  <img src={assetUrl("/assets/figma/61126.svg")} alt="" className="size-4" />
                  <span>Courier Carrier ({carrier}) · Est. 24h Transit</span>
                </div>
                <div className="flex items-center gap-2">
                  {(['Bosta', 'Aramex', 'Mylerz'] as const).map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setCarrier(c)}
                      className={`rounded-md px-2.5 py-1 text-[11.5px] font-bold ${
                        carrier === c
                          ? 'bg-[#013626] text-white'
                          : 'bg-white text-[#414944] ring-1 ring-[#e6e2d9]'
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>

              {addresses.length > 0 && (
                <div className="mt-3 flex flex-wrap items-center gap-2 text-[12px]">
                  <span className="font-semibold text-[#717974]">Saved SQL Addresses:</span>
                  {addresses.slice(0, 3).map((a) => (
                    <button
                      key={a.id}
                      type="button"
                      onClick={() => {
                        setFullName(a.recipientName);
                        setPhone(a.phone);
                        setGovernorate(a.governorate);
                        setDistrict(a.city);
                        setStreet(a.streetAddress);
                      }}
                      className="rounded-full bg-[#ece8df] px-3 py-1 font-medium text-[#013626] hover:bg-[#bbeed5]"
                    >
                      {a.city}: {a.streetAddress.slice(0, 22)}...
                    </button>
                  ))}
                </div>
              )}
            </section>

            {/* 3. Payment Protocol */}
            <section className="rounded-[16px] bg-white p-6 shadow-xs ring-1 ring-[#e6e2d9]">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex size-9 items-center justify-center rounded-full bg-[#f7f3ea]">
                    <img src={assetUrl("/assets/figma/4a1fb.svg")} alt="" className="size-4" />
                  </div>
                  <div>
                    <h2 className="font-editorial text-[19px] font-bold text-[#013626]">
                      {t.paymentProtocol}
                    </h2>
                    <p className="text-[12px] text-[#717974]">
                      Designed to eliminate peer-to-peer condition disputes
                    </p>
                  </div>
                </div>
                <span className="text-[12px] text-[#717974]">Stage 1 of 1</span>
              </div>

              <div className="mt-4 flex flex-col gap-3">
                {(
                  [
                    {
                      id: 'Cash on Delivery (COD)' as const,
                      title: 'Cash on Delivery (COD)',
                      badge: 'Standard MVP Protocol',
                      desc: 'Pay the courier after completing your 15-minute doorstep inspection.',
                    },
                    {
                      id: 'Mobile Wallet / InstaPay' as const,
                      title: 'Mobile Wallet / InstaPay',
                      badge: 'Instant Settlement',
                      desc: 'Direct transfer to fasl.courier@instapay or Vodafone Cash at handover.',
                    },
                    {
                      id: 'Card (Visa / Mastercard)' as const,
                      title: 'Card (Visa / Mastercard)',
                      badge: 'Escrow Protected',
                      desc: 'Funds held in FASL escrow until you confirm book condition.',
                    },
                    {
                      id: 'Bank Transfer' as const,
                      title: 'Bank Transfer',
                      badge: 'Institutional',
                      desc: 'Verified Egyptian bank transfer reference recorded on order.',
                    },
                  ] as const
                ).map((pm) => {
                  const active = paymentMethod === pm.id;
                  return (
                    <button
                      key={pm.id}
                      type="button"
                      onClick={() => setPaymentMethod(pm.id)}
                      className={`w-full rounded-[12px] p-4 text-left transition ${
                        active
                          ? 'border-2 border-[#013626] bg-[#fdf9f0]'
                          : 'border border-[#e6e2d9] bg-[#f7f3ea]/60 hover:bg-[#f7f3ea]'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <span
                            className={`size-4 rounded-full ${
                              active
                                ? 'border-4 border-[#013626] bg-white'
                                : 'border border-[#717974]'
                            }`}
                          />
                          <span className="font-bold text-[#013626]">{pm.title}</span>
                        </div>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                            active ? 'bg-[#013626] text-white' : 'bg-[#ece8df] text-[#717974]'
                          }`}
                        >
                          {pm.badge}
                        </span>
                      </div>
                      <p className="mt-1.5 text-[12.5px] text-[#414944]">{pm.desc}</p>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* 4. Doorstep Inspection Covenant */}
            <section className="rounded-[16px] bg-white p-6 shadow-xs ring-1 ring-[#e6e2d9]">
              <div className="flex items-center gap-3">
                <div className="flex size-9 items-center justify-center rounded-full bg-[#f7f3ea]">
                  <img src={assetUrl("/assets/figma/c329a.svg")} alt="" className="size-4" />
                </div>
                <div>
                  <h2 className="font-editorial text-[19px] font-bold text-[#013626]">
                    {t.inspectionCovenant}
                  </h2>
                  <p className="text-[12px] text-[#717974]">
                    Mandatory peer reader rights before completion
                  </p>
                </div>
              </div>

              <div className="mt-4 flex flex-col gap-3 text-[13px] text-[#1c1c16]">
                <label className="flex items-start gap-2.5">
                  <input
                    type="checkbox"
                    checked={covenant1}
                    onChange={(e) => setCovenant1(e.target.checked)}
                    required
                    className="mt-0.5 size-4 accent-[#013626]"
                  />
                  <span>
                    I understand that I am entitled to unbox and inspect book condition, edition
                    authenticity, and page completeness before handing cash or authorizing Instapay
                    to the courier.
                  </span>
                </label>
                <label className="flex items-start gap-2.5">
                  <input
                    type="checkbox"
                    checked={covenant2}
                    onChange={(e) => setCovenant2(e.target.checked)}
                    required
                    className="mt-0.5 size-4 accent-[#013626]"
                  />
                  <span>
                    I agree to the{' '}
                    <strong>72-hour doorstep escrow return &amp; dispute window</strong> in the rare
                    event of unlisted annotations or water damage overlooked during unboxing.
                  </span>
                </label>
              </div>
            </section>
          </div>

          {/* Right Consignment Staging Summary */}
          <div className="flex flex-col gap-4 lg:col-span-4">
            <div className="rounded-[16px] bg-white p-6 shadow-xs ring-1 ring-[#e6e2d9]">
              <div className="flex items-center justify-between border-b border-[#e6e2d9] pb-3">
                <div className="flex items-center gap-2">
                  <img src={assetUrl("/assets/figma/fe951.svg")} alt="" className="size-4" />
                  <h3 className="font-editorial text-[17px] font-bold text-[#013626]">
                    Consignment Staging ({cart.length})
                  </h3>
                </div>
                <span className="text-[11px] font-mono font-bold text-[#7c5800]">
                  STAGING PARCEL
                </span>
              </div>

              <div className="mt-4 flex flex-col gap-3">
                {cart.map((item, idx) => (
                  <div key={item.book.id} className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <img
                        src={assetUrl(
                          item.book.coverImage ||
                            (idx === 0 ? '/assets/figma/f5614.png' : '/assets/figma/0181c.png')
                        )}
                        alt={item.book.title}
                        className="h-14 w-11 rounded-[4px] bg-[#f1eee5] object-cover"
                      />
                      <div>
                        <p className="text-[13.5px] font-bold text-[#013626] line-clamp-1">
                          {item.book.title}
                        </p>
                        <p className="text-[11.5px] text-[#717974]">{item.book.author}</p>
                        <div className="mt-1 flex items-center gap-1.5">
                          <span className="rounded-full bg-[#bbeed5] px-2 py-0.5 text-[10px] font-bold text-[#013626]">
                            {item.book.condition}
                          </span>
                          <span className="text-[10.5px] text-[#717974]">{item.book.hub}</span>
                        </div>
                      </div>
                    </div>
                    <span className="shrink-0 text-[13.5px] font-bold text-[#013626]">
                      {item.book.priceEgp} EGP
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex flex-col gap-2.5 border-y border-[#e6e2d9] py-4 text-[13.5px]">
                <div className="flex justify-between">
                  <span className="text-[#414944]">Books Subtotal</span>
                  <span className="font-semibold text-[#013626]">{subtotal}.00 EGP</span>
                </div>
                <div className="flex justify-between">
                  <span className="inline-flex items-center gap-1 text-[#414944]">
                    Peer Courier &amp; Unboxing Grace Period
                    <img src={assetUrl("/assets/figma/944ac.svg")} alt="" className="size-3" />
                  </span>
                  <span className="font-semibold text-[#013626]">{courierFee}.00 EGP</span>
                </div>
                <div className="flex justify-between text-[#1e4d3b]">
                  <span className="inline-flex items-center gap-1">
                    <img src={assetUrl("/assets/figma/00fb3.svg")} alt="" className="size-3.5" />
                    {voucherApplied
                      ? 'University Discount (10%)'
                      : usePageCredits
                      ? 'Page Credits Discount'
                      : 'Discount (None Applied)'}
                  </span>
                  <span className="font-semibold">-{academicDiscount + creditDiscount}.00 EGP</span>
                </div>
              </div>

              <div className="mt-4 flex items-baseline justify-between">
                <div>
                  <p className="text-[14px] font-bold text-[#013626]">Total Due at Doorstep</p>
                  <p className="text-[11px] text-[#717974]">Inclusive of VAT &amp; Doorstep Escrow</p>
                </div>
                <p className="text-[24px] font-bold text-[#013626]">
                  {totalDue}.00 <span className="text-[13px]">EGP</span>
                </p>
              </div>

              <button
                type="submit"
                disabled={cart.length === 0 || !covenant1 || !covenant2}
                className="mt-5 flex h-[48px] w-full items-center justify-center gap-2 rounded-[8px] bg-[#1e4d3b] text-[14.5px] font-semibold text-white shadow-sm transition hover:bg-[#013626] disabled:opacity-50"
              >
                <img src={assetUrl("/assets/figma/3a454.svg")} alt="" className="size-4" />
                <span>Place Order (Cash on Delivery)</span>
              </button>

              <p className="mt-2 text-center text-[11.5px] text-[#717974]">
                Zero charges today. Inspected upon delivery in {district.split(' ')[0]}.
              </p>

              <div className="mt-4 flex items-center gap-2.5 rounded-[8px] bg-[#f1eee5] p-3">
                <img src={assetUrl("/assets/figma/636ce.svg")} alt="" className="size-5 shrink-0" />
                <div>
                  <p className="text-[12px] font-bold text-[#013626]">
                    FASL Escrow Protection Protocol
                  </p>
                  <p className="text-[11px] text-[#414944]">
                    72-Hour dispute guarantee backed by Ain Shams &amp; AUC peer hubs
                  </p>
                </div>
              </div>
            </div>

            {/* Page Credits Toggle Card */}
            <div className="flex items-center justify-between rounded-[14px] bg-white p-4 shadow-xs ring-1 ring-[#e6e2d9]">
              <div className="flex items-center gap-3">
                <span className="flex size-8 items-center justify-center rounded-full bg-[#fdbf40] text-xs font-bold text-[#5e4200]">
                  ★
                </span>
                <div>
                  <p className="text-[13px] font-bold text-[#013626]">Apply Page Credits</p>
                  <p className="text-[11.5px] text-[#717974]">
                    You have {user.pageCredits} recirculated credits available
                  </p>
                </div>
              </div>
              <button
                type="button"
                disabled={user.pageCredits <= 0}
                onClick={() => setUsePageCredits(!usePageCredits)}
                className={`rounded-[8px] px-3 py-1.5 text-[12px] font-bold disabled:opacity-40 ${
                  usePageCredits && !voucherApplied
                    ? 'bg-[#013626] text-white'
                    : 'bg-[#f7f3ea] text-[#013626] ring-1 ring-[#e6e2d9]'
                }`}
              >
                {user.pageCredits <= 0
                  ? '0 Credits'
                  : usePageCredits && !voucherApplied
                  ? 'Applied (-40)'
                  : 'Redeem 40'}
              </button>
            </div>
          </div>
        </form>
        )}
      </main>

      <StorefrontFooter />
    </div>
  );
}
