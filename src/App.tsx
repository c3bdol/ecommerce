import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { FaslProvider, useFasl } from './context/FaslContext';
import { ROUTER_BASENAME } from './lib/asset';
import { AdminDashboardPage } from './pages/admin/AdminDashboardPage';
import { AdminListingsPage } from './pages/admin/AdminListingsPage';
import { AdminOrdersPage } from './pages/admin/AdminOrdersPage';
import { AdminReportsPage } from './pages/admin/AdminReportsPage';
import { AdminUsersPage } from './pages/admin/AdminUsersPage';
import { BookDetailsPage } from './pages/BookDetailsPage';
import { BrowseBooksPage } from './pages/BrowseBooksPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { CreateExchangeOfferPage } from './pages/CreateExchangeOfferPage';
import { CreateListingPage } from './pages/CreateListingPage';
import { ExchangeOffersPage } from './pages/ExchangeOffersPage';
import { HomePage } from './pages/HomePage';
import { LoginPage } from './pages/LoginPage';
import { MyListingsPage } from './pages/MyListingsPage';
import { MyOrdersPage } from './pages/MyOrdersPage';
import { OrderDetailsPage } from './pages/OrderDetailsPage';
import { ProfilePage } from './pages/ProfilePage';
import { RegisterPage } from './pages/RegisterPage';

function GlobalOverlays() {
  const { toast } = useFasl();

  if (!toast) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 rounded-[10px] bg-[#013626] px-4 py-2.5 text-[13px] font-semibold text-white shadow-lg ring-1 ring-[#fdbf40]/50">
      {toast}
    </div>
  );
}

/**
 * Router basename = Vite base ("/ecommerce", or "/" at a domain root).
 * Without it the router treats the project path as a route, falls through to
 * the catch-all, and rewrites the URL to github.io/browse — a different site.
 */
const BASENAME = ROUTER_BASENAME;

export function App() {
  return (
    <FaslProvider>
      <BrowserRouter basename={BASENAME}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/browse" element={<BrowseBooksPage />} />
          <Route path="/books/:id" element={<BookDetailsPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/listings" element={<MyListingsPage />} />
          <Route path="/sell" element={<CreateListingPage />} />
          <Route path="/orders" element={<MyOrdersPage />} />
          <Route path="/orders/:id" element={<OrderDetailsPage />} />
          <Route path="/exchanges" element={<ExchangeOffersPage />} />
          <Route path="/exchanges/new" element={<CreateExchangeOfferPage />} />
          <Route path="/admin" element={<AdminDashboardPage />} />
          <Route path="/admin/users" element={<AdminUsersPage />} />
          <Route path="/admin/listings" element={<AdminListingsPage />} />
          <Route path="/admin/orders" element={<AdminOrdersPage />} />
          <Route path="/admin/reports" element={<AdminReportsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <GlobalOverlays />
      </BrowserRouter>
    </FaslProvider>
  );
}

export default App;
