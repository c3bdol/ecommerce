import { assetUrl } from '../lib/asset';
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FasalBrandMark } from './StorefrontHeader';

interface AdminShellProps {
  children: React.ReactNode;
  searchValue?: string;
  onSearchChange?: (val: string) => void;
}

export function AdminShell({ children, searchValue = '', onSearchChange }: AdminShellProps) {
  const { pathname } = useLocation();

  const navItems = [
    {
      label: 'Operations Dashboard',
      arabic: 'لوحة العمليات',
      to: '/admin',
      active: pathname === '/admin',
      badge: 'Live',
    },
    {
      label: 'Manage Users',
      arabic: 'إدارة القراء',
      to: '/admin/users',
      active: pathname === '/admin/users',
      badge: '188 OCR',
    },
    {
      label: 'Manage Listings',
      arabic: 'مراقبة الكتب',
      to: '/admin/listings',
      active: pathname === '/admin/listings',
      badge: '1 Flag',
    },
    {
      label: 'Manage Orders',
      arabic: 'متابعة الطلبات',
      to: '/admin/orders',
      active: pathname === '/admin/orders',
      badge: '42 COD',
    },
    {
      label: 'Reports & Disputes',
      arabic: 'النزاعات والتحكيم',
      to: '/admin/reports',
      active: pathname === '/admin/reports',
      badge: '2 Open',
    },
  ];

  return (
    <div className="flex min-h-screen bg-[#f7f3ea] text-[#1c1c16]">
      {/* Left Admin Sidebar (288px) */}
      <aside className="hidden lg:flex w-[288px] shrink-0 flex-col justify-between border-r border-[#e6e2d9] bg-[#fdf9f0] p-5">
        <div>
          <Link
            to="/admin"
            className="flex items-center gap-3 rounded-[12px] bg-[#f7f3ea] p-3 shadow-xs"
          >
            <FasalBrandMark />
            <div>
              <p className="text-[15px] font-bold text-[#013626]">FASL · فَصْل</p>
              <p className="text-[11px] font-medium text-[#7c5800]">Cairo Operations Node</p>
            </div>
          </Link>

          <p className="mt-6 px-2 text-[11px] font-bold uppercase tracking-[1px] text-[#717974]">
            OPERATIONS ENGINE
          </p>

          <nav className="mt-2 flex flex-col gap-1.5">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`flex items-center justify-between rounded-[10px] px-3.5 py-2.5 text-[13.5px] font-medium transition-colors ${
                  item.active
                    ? 'bg-[#013626] text-white shadow-xs'
                    : 'text-[#414944] hover:bg-[#ece8df]/70 hover:text-[#013626]'
                }`}
              >
                <div>
                  <p className="leading-tight">{item.label}</p>
                  <p
                    className={`text-[10.5px] ${
                      item.active ? 'text-[#8cbda6]' : 'text-[#717974]'
                    }`}
                  >
                    {item.arabic}
                  </p>
                </div>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                    item.active
                      ? 'bg-[#1e4d3b] text-[#fdbf40]'
                      : 'bg-[#ece8df] text-[#414944]'
                  }`}
                >
                  {item.badge}
                </span>
              </Link>
            ))}
          </nav>
        </div>

        <div className="rounded-[12px] border border-[#e6e2d9] bg-[#f7f3ea] p-4">
          <p className="text-[12px] font-semibold text-[#013626]">Greater Cairo Hub Sync</p>
          <p className="mt-1 text-[11.5px] text-[#414944]">
            Maadi, Dokki, Zamalek &amp; Nasr City nodes online. SLA 4.2h.
          </p>
          <Link
            to="/"
            className="mt-3 inline-flex w-full items-center justify-center rounded-[8px] bg-[#1e4d3b] px-3 py-2 text-[12.5px] font-semibold text-white hover:bg-[#013626]"
          >
            ← Back to Storefront
          </Link>
        </div>
      </aside>

      {/* Right Main Column */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-[80px] items-center justify-between gap-4 border-b border-[#e6e2d9] bg-[rgba(253,249,240,0.92)] px-4 backdrop-blur-xl sm:px-8">
          <div className="flex flex-1 items-center gap-3">
            <Link to="/" className="lg:hidden">
              <FasalBrandMark size="sm" />
            </Link>
            <input
              type="text"
              value={searchValue}
              onChange={(e) => onSearchChange?.(e.target.value)}
              placeholder="Search orders (#FSL-ORD), users (@handle), ISBN, or disputes (#REP)..."
              className="h-[40px] w-full max-w-[440px] rounded-[8px] border border-[#e6e2d9] bg-white px-3.5 text-[13px] text-[#1c1c16] placeholder-[#717974] focus:outline-none focus:ring-2 focus:ring-[#1e4d3b]/30"
            />
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden md:inline-flex items-center gap-1.5 rounded-full bg-[#bbeed5]/70 px-3 py-1 text-[11.5px] font-semibold text-[#013626]">
              <span className="size-2 rounded-full bg-[#1e4d3b]" />
              Cairo Hubs Live
            </span>
            <Link
              to="/"
              className="rounded-[8px] border border-[#e6e2d9] bg-white px-3 py-1.5 text-[12.5px] font-medium text-[#1e4d3b] hover:bg-[#ece8df]"
            >
              Storefront
            </Link>
            <div className="flex items-center gap-2">
              <img
                src={assetUrl("/assets/figma/0c421.png")}
                alt="Admin"
                className="size-8 rounded-full object-cover ring-1 ring-[#e6e2d9]"
              />
              <div className="hidden sm:block text-left">
                <p className="text-[12.5px] font-semibold text-[#013626]">Ops Lead</p>
                <p className="text-[10.5px] text-[#717974]">Cairo HQ</p>
              </div>
            </div>
          </div>
        </header>

        {/* Mobile Admin Nav */}
        <div className="flex lg:hidden items-center gap-2 overflow-x-auto border-b border-[#e6e2d9] bg-[#fdf9f0] px-4 py-2 text-[12.5px]">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={`shrink-0 rounded-[8px] px-3 py-1 font-medium ${
                item.active ? 'bg-[#013626] text-white' : 'text-[#414944] hover:bg-[#ece8df]'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>

        <main className="mx-auto w-full max-w-[1120px] flex-1 p-4 sm:p-8">{children}</main>
      </div>
    </div>
  );
}
