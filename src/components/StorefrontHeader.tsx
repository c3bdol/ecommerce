import { assetUrl } from '../lib/asset';
import { type FormEvent, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useFasl } from '../context/FaslContext';
import { getT } from '../i18n/translations';

export function FasalBrandMark({ size = 'md' }: { size?: 'sm' | 'md' }) {
  return (
    <div
      className={`flex items-center justify-center rounded-[10px] bg-[#013626] text-[#fdbf40] shadow-xs ${
        size === 'sm' ? 'size-8 text-base' : 'size-9 text-lg'
      }`}
    >
      <span className="font-editorial font-bold leading-none">ف</span>
    </div>
  );
}

export function StorefrontHeader() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const {
    cart,
    user,
    language,
    toggleLanguage,
    searchQuery,
    setSearchQuery,
    signOut,
  } = useFasl();
  const [menuOpen, setMenuOpen] = useState(false);
  const t = getT(language);

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    navigate('/browse');
  };

  const navItems = [
    { label: t.navHome, to: '/', active: pathname === '/' },
    {
      label: t.navBrowse,
      to: '/browse',
      active: pathname.startsWith('/browse') || pathname.startsWith('/books/'),
    },
    {
      label: t.navSell,
      to: '/sell',
      active: pathname.startsWith('/sell') || pathname.startsWith('/listings'),
    },
    {
      label: t.navExchange,
      to: '/exchanges',
      active: pathname.startsWith('/exchanges'),
    },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#e6e2d9]/70 bg-[rgba(253,249,240,0.92)] backdrop-blur-xl shadow-[0px_1px_8px_0px_rgba(28,37,33,0.04)]">
      <div className="mx-auto flex h-[80px] max-w-[1280px] items-center justify-between gap-4 px-4 sm:px-8 lg:px-[40px]">
        <Link to="/" className="flex shrink-0 items-center gap-3">
          <FasalBrandMark />
          <div className="flex flex-col">
            <span className="text-[18px] font-semibold tracking-[-0.45px] text-[#013626] leading-[22px]">
              FASL · فَصْل
            </span>
            <span className="text-[11px] font-medium text-[#414944] leading-[15px]">
              {t.brandSub}
            </span>
          </div>
        </Link>

        <form
          onSubmit={handleSearch}
          className="hidden flex-1 max-w-[440px] md:flex items-center"
        >
          <div className="relative flex w-full items-center">
            <img
              src={assetUrl("/assets/figma/96c49.svg")}
              alt=""
              className="pointer-events-none absolute left-[14px] size-[15px]"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.searchPlaceholder}
              className="h-[42px] w-full rounded-[8px] bg-white pl-[40px] pr-4 text-[13.5px] text-[#1c1c16] placeholder-[#717974] shadow-[0px_0px_0px_1px_#e6e2d9] focus:outline-none focus:ring-2 focus:ring-[#1e4d3b]/30"
            />
          </div>
        </form>

        <nav className="hidden xl:flex items-center gap-1.5">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={`rounded-[8px] px-3 py-1.5 text-[14px] transition-colors whitespace-nowrap ${
                item.active
                  ? 'bg-[#1e4d3b] font-bold text-white'
                  : 'font-normal text-[#414944] hover:bg-[#ece8df]/70 hover:text-[#013626]'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={toggleLanguage}
            className="hidden sm:inline-flex items-center rounded-[6px] px-2 py-1 text-[12px] font-medium text-[#414944] hover:bg-[#ece8df]/80"
          >
            {language === 'en' ? 'العربية | EN' : 'EN | العربية'}
          </button>

          <Link
            to="/cart"
            className="relative flex items-center justify-center rounded-[8px] p-2 hover:bg-[#ece8df]/70"
            aria-label="Shopping Cart"
          >
            <img
              src={assetUrl("/assets/figma/76891.svg")}
              alt="Cart"
              className="h-[20px] w-[16px]"
            />
            <span className="absolute -right-1 -top-1 flex size-[20px] items-center justify-center rounded-full bg-[#fdbf40] text-[11px] font-bold text-[#6f4e00]">
              {cart.length}
            </span>
          </Link>

          <div className="relative">
            {user.isSignedIn ? (
              <button
                type="button"
                onClick={() => setMenuOpen((o) => !o)}
                className="flex items-center gap-2 rounded-[10px] py-1 pl-1 pr-2 hover:bg-[#ece8df]/70"
              >
                <img
                  src={assetUrl(user.avatar || '/assets/figma/0c421.png')}
                  alt={user.name}
                  referrerPolicy="no-referrer"
                  className="size-[32px] rounded-full object-cover ring-1 ring-[#e6e2d9]"
                />
                <div className="hidden sm:flex flex-col items-start text-left">
                  <span className="max-w-[130px] truncate text-[13.5px] font-semibold leading-[17px] text-[#1c1c16]">
                    {user.name}
                  </span>
                  <span className="max-w-[130px] truncate text-[11px] font-medium leading-[14px] text-[#717974]">
                    {user.university}
                  </span>
                </div>
              </button>
            ) : (
              <Link
                to="/login"
                className="rounded-[8px] bg-[#1e4d3b] px-3.5 py-2 text-[13px] font-semibold text-white hover:bg-[#013626]"
              >
                {t.signIn}
              </Link>
            )}

            {menuOpen && (
              <div
                className="absolute right-0 mt-2 w-60 rounded-[12px] border border-[#e6e2d9] bg-[#fdf9f0] p-2 shadow-xl"
                onMouseLeave={() => setMenuOpen(false)}
              >
                <div className="border-b border-[#e6e2d9] px-3 py-2">
                  <p className="text-[13px] font-semibold text-[#013626]">{user.name}</p>
                  <p className="text-[11px] text-[#717974]">{user.email}</p>
                  <p className="mt-1 inline-block rounded-full bg-[#ffdea8] px-2 py-0.5 text-[10px] font-bold text-[#6f4e00]">
                    {user.pageCredits} {t.pageCredits}
                  </p>
                </div>
                <div className="mt-1 flex flex-col gap-0.5 text-[13px]">
                  <Link
                    to="/profile"
                    onClick={() => setMenuOpen(false)}
                    className="rounded-[8px] px-3 py-1.5 text-[#1c1c16] hover:bg-[#ece8df]"
                  >
                    {t.profileOverview}
                  </Link>
                  <Link
                    to="/listings"
                    onClick={() => setMenuOpen(false)}
                    className="rounded-[8px] px-3 py-1.5 text-[#1c1c16] hover:bg-[#ece8df]"
                  >
                    {t.myListings}
                  </Link>
                  <Link
                    to="/orders"
                    onClick={() => setMenuOpen(false)}
                    className="rounded-[8px] px-3 py-1.5 text-[#1c1c16] hover:bg-[#ece8df]"
                  >
                    {t.myOrders}
                  </Link>
                  <Link
                    to="/exchanges"
                    onClick={() => setMenuOpen(false)}
                    className="rounded-[8px] px-3 py-1.5 text-[#1c1c16] hover:bg-[#ece8df]"
                  >
                    {t.navExchange}
                  </Link>
                  <Link
                    to="/admin"
                    onClick={() => setMenuOpen(false)}
                    className="mt-1 rounded-[8px] bg-[#013626]/10 px-3 py-1.5 font-semibold text-[#013626] hover:bg-[#013626]/20"
                  >
                    {t.adminConsole}
                  </Link>
                  <div className="my-1 border-t border-[#e6e2d9]" />
                  <Link
                    to="/login"
                    onClick={() => setMenuOpen(false)}
                    className="rounded-[8px] px-3 py-1.5 text-[#414944] hover:bg-[#ece8df]"
                  >
                    {t.switchAccount}
                  </Link>
                  <Link
                    to="/register"
                    onClick={() => setMenuOpen(false)}
                    className="rounded-[8px] px-3 py-1.5 text-[#414944] hover:bg-[#ece8df]"
                  >
                    {t.registerNew}
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      signOut();
                      setMenuOpen(false);
                    }}
                    className="rounded-[8px] px-3 py-1.5 text-left text-red-700 hover:bg-red-50"
                  >
                    {t.signOut}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile / Tablet nav strip */}
      <div className="flex xl:hidden items-center gap-2 overflow-x-auto border-t border-[#e6e2d9]/60 px-4 py-2 text-[13px]">
        {navItems.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            className={`shrink-0 rounded-[8px] px-3 py-1 ${
              item.active
                ? 'bg-[#1e4d3b] font-semibold text-white'
                : 'text-[#414944] hover:bg-[#ece8df]'
            }`}
          >
            {item.label}
          </Link>
        ))}
        <Link
          to="/orders"
          className="shrink-0 rounded-[8px] px-3 py-1 text-[#414944] hover:bg-[#ece8df]"
        >
          My Orders
        </Link>
        <Link
          to="/admin"
          className="shrink-0 rounded-[8px] bg-[#ffdea8]/60 px-3 py-1 font-medium text-[#6f4e00]"
        >
          Admin Console
        </Link>
      </div>
    </header>
  );
}
