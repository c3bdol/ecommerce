import { Link, useLocation } from 'react-router-dom';
import { useFasl } from '../context/FaslContext';
import { getT } from '../i18n/translations';

export function AccountSubNav() {
  const { pathname } = useLocation();
  const { books, orders, exchangeOffers, user, language } = useFasl();
  const t = getT(language);
  const myListingsCount = books.filter(
    (b) => b.sellerId === (user.uid || 'u-mohamed') || (user.handle && b.sellerHandle === user.handle)
  ).length;
  const pendingExchanges = exchangeOffers.filter((e) => e.status === 'Pending').length;

  const tabs = [
    { label: t.profileOverview, to: '/profile', active: pathname === '/profile' },
    {
      label: t.myListings,
      badge: String(myListingsCount),
      badgeTone: 'neutral',
      to: '/listings',
      active: pathname === '/listings',
    },
    {
      label: t.myOrders,
      badge: String(orders.filter((o) => o.buyerName.toLowerCase() === user.name.toLowerCase()).length),
      badgeTone: 'green',
      to: '/orders',
      active: pathname.startsWith('/orders'),
    },
    {
      label: t.exchangeOffers,
      badge: String(pendingExchanges || exchangeOffers.length),
      badgeTone: 'amber',
      to: '/exchanges',
      active: pathname.startsWith('/exchanges'),
    },
    {
      label: t.pageCredits,
      badge: `${user.pageCredits} pts`,
      badgeTone: 'gold',
      to: '/profile#credits',
      active: false,
    },
  ];

  return (
    <div className="border-b border-[#e6e2d9] bg-[#fdf9f0]">
      <div className="mx-auto flex max-w-[1280px] items-center gap-3 overflow-x-auto px-4 py-2.5 sm:px-8 lg:px-[40px]">
        {tabs.map((t) => (
          <Link
            key={t.label}
            to={t.to}
            className={`flex shrink-0 items-center gap-2 rounded-[8px] px-3 py-1.5 text-[13.5px] font-medium transition-colors ${
              t.active
                ? 'bg-[#013626] text-white'
                : 'text-[#414944] hover:bg-[#ece8df]/80'
            }`}
          >
            <span>{t.label}</span>
            {t.badge && (
              <span
                className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                  t.active
                    ? 'bg-[#1e4d3b] text-[#bbeed5]'
                    : t.badgeTone === 'gold'
                    ? 'bg-[#fdbf40] text-[#6f4e00]'
                    : t.badgeTone === 'amber'
                    ? 'bg-[#ffdea8] text-[#6f4e00]'
                    : t.badgeTone === 'green'
                    ? 'bg-[#bbeed5] text-[#013626]'
                    : 'bg-[#ece8df] text-[#414944]'
                }`}
              >
                {t.badge}
              </span>
            )}
          </Link>
        ))}
      </div>
    </div>
  );
}
