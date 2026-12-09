import { Link } from 'react-router-dom';
import { useFasl } from '../context/FaslContext';
import { getT } from '../i18n/translations';

export function StorefrontFooter() {
  const { language } = useFasl();
  const t = getT(language);

  return (
    <footer className="mt-auto border-t border-[#e6e2d9] bg-[#f7f3ea] text-[#414944]">
      <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-8 lg:px-[40px]">
        <div className="grid grid-cols-1 gap-8 border-b border-[#e6e2d9] pb-8 md:grid-cols-4">
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <span className="text-[18px] font-bold text-[#013626]">FASL · فَصْل</span>
            </div>
            <p className="text-[13.5px] leading-[22px] text-[#414944]">{t.footerDesc}</p>
            <div className="pt-1">
              <span className="inline-flex rounded-full bg-[#1e4d3b] px-3 py-1 text-[11px] font-semibold text-[#8cbda6]">
                {t.heroBadge}
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <h4 className="text-[16px] font-semibold text-[#013626]">{t.footerMarketplace}</h4>
            <ul className="flex flex-col gap-1.5 text-[13.5px]">
              <li>
                <Link to="/browse" className="hover:text-[#013626] hover:underline">
                  {t.navBrowse}
                </Link>
              </li>
              <li>
                <Link to="/sell" className="hover:text-[#013626] hover:underline">
                  {t.navSell}
                </Link>
              </li>
              <li>
                <Link to="/exchanges" className="hover:text-[#013626] hover:underline">
                  {t.navExchange}
                </Link>
              </li>
              <li>
                <Link to="/profile" className="hover:text-[#013626] hover:underline">
                  {t.profileOverview}
                </Link>
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-2">
            <h4 className="text-[16px] font-semibold text-[#013626]">{t.footerTrust}</h4>
            <ul className="flex flex-col gap-1.5 text-[13.5px]">
              <li>
                <Link to="/orders" className="hover:text-[#013626] hover:underline">
                  {t.myOrders}
                </Link>
              </li>
              <li>
                <Link to="/checkout" className="hover:text-[#013626] hover:underline">
                  {t.paymentAtDoorstep}
                </Link>
              </li>
              <li>
                <Link to="/sell" className="hover:text-[#013626] hover:underline">
                  {t.conditionTitle}
                </Link>
              </li>
              <li>
                <Link to="/admin" className="font-medium text-[#1e4d3b] hover:underline">
                  {t.adminConsole}
                </Link>
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-2">
            <h4 className="text-[16px] font-semibold text-[#013626]">{t.footerHubs}</h4>
            <p className="text-[13.5px] leading-[20px]">{t.footerHubsDesc}</p>
            <div className="pt-1 text-[12px] font-medium text-[#414944]">
              <p>salam@fasl-books.eg</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 pt-4 text-[12px] font-medium text-[#717974] sm:flex-row sm:items-center">
          <p>{t.footerRights}</p>
          <div className="flex flex-wrap items-center gap-4">
            <Link to="/login" className="hover:text-[#013626]">
              {t.signIn}
            </Link>
            <Link to="/register" className="hover:text-[#013626]">
              {t.registerNew}
            </Link>
            <Link to="/orders" className="hover:text-[#013626]">
              {t.myOrders}
            </Link>
            <Link to="/admin" className="hover:text-[#013626]">
              {t.adminConsole}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
