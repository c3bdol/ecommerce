import { assetUrl } from '../lib/asset';
import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  ADMIN_DISPUTES,
  ADMIN_USERS,
  INITIAL_BOOKS,
  INITIAL_EXCHANGE_OFFERS,
  INITIAL_ORDERS,
} from '../data/mockData';
import {
  buildDefaultAddresses,
  buildSqlAdminUsers,
  buildSqlBooks,
  buildSqlExchangeOffers,
  buildSqlOrders,
  buildSqlReviews,
} from '../data/sqlSeed';
import {
  fetchCustomerProfileFromFirestore,
  firebaseLoginEmail,
  firebaseLoginGoogle,
  firebaseLogout,
  firebaseRegisterEmail,
  isFirebaseConfigured,
  subscribeFirebaseAuth,
  syncCustomerProfileToFirestore,
} from '../lib/firebase';
import type {
  AdminUserRecord,
  BookItem,
  BookReview,
  CartItem,
  CustomerAddress,
  DisputeReport,
  ExchangeOffer,
  OrderRecord,
  PaymentMethodType,
  ShippingCarrierType,
} from '../types/fasl';

const STORAGE_KEY = 'fasl_marketplace_db_v1';

/**
 * Builds before the base-path fix persisted absolute asset paths WITHOUT the
 * Vite base (`"/assets/covers/x.svg"`). On a project site those 404, so the
 * rehydrated state silently overrode the corrected bundle. Rewrite them on
 * read; already-prefixed values don't match and are left alone.
 */
const BASE_URL = import.meta.env.BASE_URL;
const needsAssetMigration = BASE_URL !== '/' && BASE_URL !== '';
const migrateAssetPaths = (raw: string): string =>
  needsAssetMigration ? raw.replace(/"\/assets\//g, `"${BASE_URL}assets/`) : raw;

export interface UserProfile {
  uid?: string;
  name: string;
  arabicName: string;
  handle: string;
  email: string;
  phone: string;
  university: string;
  studentId: string;
  bio: string;
  governorate: string;
  district: string;
  streetAddress: string;
  landmark: string;
  courierNote: string;
  pageCredits: number;
  avatar: string;
  isSignedIn: boolean;
}

interface PersistedState {
  user: UserProfile;
  books: BookItem[];
  wishlistIds: string[];
  cart: CartItem[];
  orders: OrderRecord[];
  exchangeOffers: ExchangeOffer[];
  reviews: BookReview[];
  addresses: CustomerAddress[];
  adminUsers: AdminUserRecord[];
  disputes: DisputeReport[];
}

function resolveUniversityFromEmail(email: string): string {
  const lower = email.toLowerCase();
  if (lower.includes('mu.edu.eg') || lower.includes('minia.edu.eg')) {
    return 'Minya University (جامعة المنيا)';
  }
  if (lower.includes('cu.edu.eg')) return 'Cairo University';
  if (lower.includes('asu.edu.eg')) return 'Ain Shams University';
  if (lower.includes('alexu.edu.eg')) return 'Alexandria University';
  if (lower.includes('mans.edu.eg')) return 'Mansoura University';
  if (lower.includes('helwan.edu.eg')) return 'Helwan University';
  return 'Minya University (جامعة المنيا)';
}

function createGuestProfile(): UserProfile {
  return {
    name: 'Guest Reader',
    arabicName: '',
    handle: '@guest',
    email: '',
    phone: '',
    university: 'Minya University (جامعة المنيا)',
    studentId: '',
    bio: 'FASL community reader.',
    governorate: 'Minya (المنيا)',
    district: 'Minya',
    streetAddress: '',
    landmark: '',
    courierNote: '',
    pageCredits: 120,
    avatar: assetUrl('/assets/figma/0c421.png'),
    isSignedIn: false,
  };
}

function buildFirebaseUserProfile(
  fbUser: { uid: string; displayName: string | null; email: string | null; photoURL: string | null; phoneNumber: string | null },
  remote?: Record<string, unknown> | null
): UserProfile {
  const email = (remote?.email as string) || fbUser.email || '';
  const name =
    (remote?.full_name as string) ||
    fbUser.displayName ||
    (email ? email.split('@')[0] : 'FASL Reader');
  const handleBase = (email ? email.split('@')[0] : name).toLowerCase().replace(/[^a-z0-9._-]/g, '');
  const isEdu = email.toLowerCase().endsWith('.edu.eg');

  return {
    uid: fbUser.uid,
    name,
    arabicName: (remote?.arabic_name as string) || '',
    handle: `@${handleBase || 'reader'}`,
    email,
    phone: (remote?.phone as string) || fbUser.phoneNumber || '',
    university: (remote?.university as string) || resolveUniversityFromEmail(email),
    studentId: (remote?.student_id as string) || (isEdu ? 'Verified .edu.eg Member' : 'Community Reader'),
    bio: (remote?.bio as string) || 'FASL community reader & book exchanger.',
    governorate: (remote?.governorate as string) || 'Minya (المنيا)',
    district: (remote?.district as string) || 'Minya',
    streetAddress: (remote?.street_address as string) || '',
    landmark: (remote?.landmark as string) || '',
    courierNote: (remote?.courier_note as string) || '',
    pageCredits: typeof remote?.page_credits === 'number' ? Math.max(0, remote.page_credits) : 120,
    avatar: (remote?.avatar as string) || fbUser.photoURL || assetUrl('/assets/figma/0c421.png'),
    isSignedIn: true,
  };
}

function createInitialState(): PersistedState {
  const sqlBooks = buildSqlBooks();
  const sqlOrders = buildSqlOrders(sqlBooks);
  const sqlReviews = buildSqlReviews(sqlBooks);
  const sqlUsers = buildSqlAdminUsers();
  const sqlExchanges = buildSqlExchangeOffers(sqlBooks);

  const mergedBooks = [...INITIAL_BOOKS, ...sqlBooks];
  const mergedOrders = [...INITIAL_ORDERS, ...sqlOrders];
  const mergedExchanges = [...INITIAL_EXCHANGE_OFFERS, ...sqlExchanges];
  const mergedUsers = [...ADMIN_USERS, ...sqlUsers];

  return {
    user: isFirebaseConfigured
      ? createGuestProfile()
      : {
          name: 'Mohamed Ibrahim',
          arabicName: 'محمد إبراهيم',
          handle: '@m.ibrahim',
          email: 'm.ibrahim@eng.asu.edu.eg',
          phone: '+20 010 1234 5678',
          university: 'Ain Shams Univ',
          studentId: '#ASU-ENG-99014 (Ain Shams)',
          bio: 'Undergraduate Software Engineering student at Ain Shams University. Avid reader of contemporary Arab realism, regional historical essays, and technical literature. Happy to swap books at Cairo Uni Gate or Maadi Degla.',
          governorate: 'Cairo (القاهرة)',
          district: 'Maadi / Degla (المعادي - دجلة)',
          streetAddress: 'Building 14, Road 218, Apt 4B, Degla',
          landmark: "Facing Victoria Square, beside Beano's Café",
          courierNote: 'Call upon arrival at the outer gate; doorman will assist.',
          pageCredits: 120,
          avatar: assetUrl('/assets/figma/0c421.png'),
          isSignedIn: true,
        },
    books: mergedBooks,
    wishlistIds: ['between-the-palaces'],
    cart: [
      { book: INITIAL_BOOKS[2], consignmentId: 'Consignment #0482', quantity: 1 },
      { book: INITIAL_BOOKS[7], consignmentId: 'Consignment #0489', quantity: 1 },
    ],
    orders: mergedOrders,
    exchangeOffers: mergedExchanges,
    reviews: sqlReviews,
    addresses: buildDefaultAddresses(),
    adminUsers: mergedUsers,
    disputes: ADMIN_DISPUTES,
  };
}

function loadPersistedState(): PersistedState {
  const fallback = createInitialState();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(migrateAssetPaths(raw)) as Partial<PersistedState>;
    return {
      user: parsed.user ?? fallback.user,
      books: parsed.books?.length ? parsed.books : fallback.books,
      wishlistIds: parsed.wishlistIds ?? fallback.wishlistIds,
      cart: parsed.cart ?? fallback.cart,
      orders: parsed.orders?.length ? parsed.orders : fallback.orders,
      exchangeOffers: parsed.exchangeOffers?.length ? parsed.exchangeOffers : fallback.exchangeOffers,
      reviews: parsed.reviews?.length ? parsed.reviews : fallback.reviews,
      addresses: parsed.addresses?.length ? parsed.addresses : fallback.addresses,
      adminUsers: parsed.adminUsers?.length ? parsed.adminUsers : fallback.adminUsers,
      disputes: parsed.disputes?.length ? parsed.disputes : fallback.disputes,
    };
  } catch {
    return fallback;
  }
}

interface FaslContextValue {
  language: 'en' | 'ar';
  toggleLanguage: () => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  firebaseEnabled: boolean;
  authLoading: boolean;
  user: UserProfile;
  updateUser: (patch: Partial<UserProfile>) => void;
  signIn: (email: string, password?: string) => Promise<void>;
  registerAccount: (payload: {
    name: string;
    email: string;
    phone: string;
    password: string;
    hub?: string;
  }) => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
  books: BookItem[];
  addBookListing: (book: BookItem) => void;
  updateBookListing: (id: string, patch: Partial<BookItem>) => void;
  toggleListingStatus: (id: string) => void;
  deleteListing: (id: string) => void;
  wishlistIds: string[];
  toggleWishlist: (id: string) => void;
  cart: CartItem[];
  addToCart: (book: BookItem) => void;
  removeFromCart: (bookId: string) => void;
  usePageCredits: boolean;
  setUsePageCredits: (val: boolean) => void;
  voucherApplied: boolean;
  setVoucherApplied: (val: boolean) => void;
  orders: OrderRecord[];
  placeOrder: (
    recipientOverride?: Partial<UserProfile> & {
      paymentMethod?: PaymentMethodType;
      carrier?: ShippingCarrierType;
    }
  ) => OrderRecord;
  exchangeOffers: ExchangeOffer[];
  updateExchangeStatus: (id: string, status: ExchangeOffer['status']) => void;
  proposeExchange: (offer: ExchangeOffer) => void;
  reviews: BookReview[];
  addReview: (bookId: string, rating: number, comment: string) => void;
  addresses: CustomerAddress[];
  addAddress: (addr: Omit<CustomerAddress, 'id'>) => void;
  removeAddress: (id: string) => void;
  setDefaultAddress: (id: string) => void;
  adminUsers: AdminUserRecord[];
  updateAdminUserStatus: (id: string, status: AdminUserRecord['status']) => void;
  disputes: DisputeReport[];
  resolveDispute: (id: string, status: DisputeReport['status'], note: string) => void;
  resetDatabaseToSeed: () => void;
  toast: string | null;
  showToast: (msg: string) => void;
}

const FaslContext = createContext<FaslContextValue | null>(null);

export function FaslProvider({ children }: { children: React.ReactNode }) {
  const initial = useMemo(() => loadPersistedState(), []);

  const [language, setLanguage] = useState<'en' | 'ar'>('en');
  const [searchQuery, setSearchQuery] = useState('');
  const [toast, setToast] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState<boolean>(
    isFirebaseConfigured && !initial.user.isSignedIn
  );

  const [user, setUser] = useState<UserProfile>(initial.user);
  const [books, setBooks] = useState<BookItem[]>(initial.books);
  const [wishlistIds, setWishlistIds] = useState<string[]>(initial.wishlistIds);
  const [cart, setCart] = useState<CartItem[]>(initial.cart);
  const [usePageCredits, setUsePageCreditsState] = useState(false);
  const [voucherApplied, setVoucherAppliedState] = useState(true);
  const [orders, setOrders] = useState<OrderRecord[]>(initial.orders);
  const [exchangeOffers, setExchangeOffers] = useState<ExchangeOffer[]>(initial.exchangeOffers);
  const [reviews, setReviews] = useState<BookReview[]>(initial.reviews);
  const [addresses, setAddresses] = useState<CustomerAddress[]>(initial.addresses);
  const [adminUsers, setAdminUsers] = useState<AdminUserRecord[]>(initial.adminUsers);
  const [disputes, setDisputes] = useState<DisputeReport[]>(initial.disputes);

  useEffect(() => {
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language === 'ar' ? 'ar-EG' : 'en';
  }, [language]);

  useEffect(() => {
    try {
      const payload: PersistedState = {
        user,
        books,
        wishlistIds,
        cart,
        orders,
        exchangeOffers,
        reviews,
        addresses,
        adminUsers,
        disputes,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors
    }
  }, [user, books, wishlistIds, cart, orders, exchangeOffers, reviews, addresses, adminUsers, disputes]);

  useEffect(() => {
    if (!isFirebaseConfigured) return;
    return subscribeFirebaseAuth((fbUser) => {
      if (fbUser) {
        // Set user immediately from Firebase Auth so /profile renders with zero delay
        setUser((prev) => ({
          ...buildFirebaseUserProfile(fbUser, null),
          bio: prev.uid === fbUser.uid && prev.bio ? prev.bio : 'FASL community reader & book exchanger.',
          phone: prev.uid === fbUser.uid && prev.phone ? prev.phone : fbUser.phoneNumber || '',
          pageCredits: prev.uid === fbUser.uid ? prev.pageCredits : 120,
        }));
        setAuthLoading(false);
        // Hydrate any extra fields from Firestore in the background
        void fetchCustomerProfileFromFirestore(fbUser.uid).then((remote) => {
          if (remote) {
            setUser(buildFirebaseUserProfile(fbUser, remote));
          }
        });
      } else {
        setUser(createGuestProfile());
        setAuthLoading(false);
      }
    });
  }, []);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 3200);
  }, []);

  const toggleLanguage = useCallback(() => {
    setLanguage((prev) => {
      const next = prev === 'en' ? 'ar' : 'en';
      showToast(next === 'ar' ? 'تم تفعيل العرض الثنائي (العربية / EN)' : 'Switched to English primary view');
      return next;
    });
  }, [showToast]);

  const updateUser = useCallback(
    (patch: Partial<UserProfile>) => {
      setUser((prev) => {
        const next = { ...prev, ...patch };
        if (isFirebaseConfigured && next.uid) {
          void syncCustomerProfileToFirestore(next.uid, {
            full_name: next.name,
            email: next.email,
            phone: next.phone,
            university: next.university,
            bio: next.bio,
            governorate: next.governorate,
            district: next.district,
            street_address: next.streetAddress,
            page_credits: next.pageCredits,
          });
        }
        return next;
      });
      showToast('Profile details updated');
    },
    [showToast]
  );

  const signIn = useCallback(
    async (email: string, password?: string) => {
      if (isFirebaseConfigured && password) {
        const fbUser = await firebaseLoginEmail(email, password);
        setUser(buildFirebaseUserProfile(fbUser, null));
        setAuthLoading(false);
        void fetchCustomerProfileFromFirestore(fbUser.uid).then((remote) => {
          if (remote) setUser(buildFirebaseUserProfile(fbUser, remote));
        });
        showToast('Signed in with Firebase Auth');
        return;
      }

      const matchedCustomer = adminUsers.find(
        (u) => u.email.toLowerCase() === email.trim().toLowerCase()
      );
      setUser((prev) => ({
        ...prev,
        name: matchedCustomer ? matchedCustomer.name : email.split('@')[0] || prev.name,
        arabicName: '',
        handle: matchedCustomer
          ? matchedCustomer.handle
          : `@${(email.split('@')[0] || 'reader').toLowerCase()}`,
        phone: matchedCustomer ? matchedCustomer.phone : prev.phone,
        email: email || prev.email,
        isSignedIn: true,
      }));
      showToast('Signed in to FASL Cairo Network');
    },
    [adminUsers, showToast]
  );

  const registerAccount = useCallback(
    async (payload: { name: string; email: string; phone: string; password: string; hub?: string }) => {
      const formattedPhone = payload.phone.startsWith('+20') ? payload.phone : `+20 ${payload.phone}`;
      if (isFirebaseConfigured) {
        const fbUser = await firebaseRegisterEmail(payload.email, payload.password, payload.name);
        const profile = buildFirebaseUserProfile(fbUser, {
          full_name: payload.name,
          email: payload.email,
          phone: formattedPhone,
          district: payload.hub || 'Cairo',
          page_credits: 160,
        });
        await syncCustomerProfileToFirestore(fbUser.uid, {
          uid: fbUser.uid,
          full_name: payload.name,
          email: payload.email,
          phone: formattedPhone,
          district: payload.hub || 'Cairo',
          page_credits: 160,
          created_at: new Date().toISOString(),
        });
        setUser(profile);
        showToast('Account created! +40 Page Credits added.');
        return;
      }

      const newUserRecord: AdminUserRecord = {
        id: `USR-${Date.now().toString().slice(-4)}`,
        name: payload.name,
        handle: `@${payload.name.toLowerCase().replace(/\s+/g, '.')}`,
        initials: payload.name
          .split(' ')
          .map((n) => n[0])
          .join('')
          .slice(0, 2)
          .toUpperCase(),
        role: 'Student Reader',
        university: resolveUniversityFromEmail(payload.email),
        phone: formattedPhone,
        email: payload.email,
        status: 'Verified',
        activitySummary: 'Joined today',
        trustScore: 95,
      };
      setAdminUsers((prev) => [newUserRecord, ...prev]);
      setUser({
        ...createGuestProfile(),
        name: payload.name,
        handle: newUserRecord.handle,
        email: payload.email,
        phone: formattedPhone,
        university: resolveUniversityFromEmail(payload.email),
        district: payload.hub || 'Minya',
        pageCredits: 160,
        isSignedIn: true,
      });
      showToast('Welcome to FASL! +40 Page Credits added to your ledger.');
    },
    [showToast]
  );

  const signInWithGoogle = useCallback(async () => {
    if (!isFirebaseConfigured) {
      showToast('Connect Firebase in .env to enable Google Sign-In');
      return;
    }
    const fbUser = await firebaseLoginGoogle();
    setUser(buildFirebaseUserProfile(fbUser, null));
    setAuthLoading(false);
    void fetchCustomerProfileFromFirestore(fbUser.uid).then((remote) => {
      if (remote) setUser(buildFirebaseUserProfile(fbUser, remote));
    });
    showToast('Signed in with Google');
  }, [showToast]);

  const signOut = useCallback(async () => {
    if (isFirebaseConfigured) {
      await firebaseLogout();
    }
    setUser(createGuestProfile());
    showToast('Signed out');
  }, [showToast]);

  const addBookListing = useCallback(
    (book: BookItem) => {
      setBooks((prev) => [book, ...prev]);
      showToast(`Published "${book.title}" to catalog`);
    },
    [showToast]
  );

  const updateBookListing = useCallback(
    (id: string, patch: Partial<BookItem>) => {
      setBooks((prev) => prev.map((b) => (b.id === id ? { ...b, ...patch } : b)));
      showToast('Listing details updated');
    },
    [showToast]
  );

  const toggleListingStatus = useCallback(
    (id: string) => {
      setBooks((prev) =>
        prev.map((b) =>
          b.id === id
            ? {
                ...b,
                listingStatus: b.listingStatus === 'Active' ? 'Quarantined' : 'Active',
              }
            : b
        )
      );
      showToast('Listing visibility updated');
    },
    [showToast]
  );

  const deleteListing = useCallback(
    (id: string) => {
      setBooks((prev) => prev.filter((b) => b.id !== id));
      showToast('Listing removed from shelf');
    },
    [showToast]
  );

  const toggleWishlist = useCallback((id: string) => {
    setWishlistIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  }, []);

  const addToCart = useCallback(
    (book: BookItem) => {
      setCart((prev) => {
        if (prev.some((c) => c.book.id === book.id)) {
          showToast(`"${book.title}" is already in your cart`);
          return prev;
        }
        const num = Math.floor(480 + Math.random() * 500);
        showToast(`Added "${book.title}" to cart`);
        return [...prev, { book, consignmentId: `Consignment #0${num}`, quantity: 1 }];
      });
    },
    [showToast]
  );

  const removeFromCart = useCallback(
    (bookId: string) => {
      setCart((prev) => prev.filter((c) => c.book.id !== bookId));
      showToast('Removed book from cart');
    },
    [showToast]
  );

  const setUsePageCredits = useCallback(
    (val: boolean) => {
      if (val) {
        if (user.pageCredits <= 0) {
          showToast('You have 0 Page Credits available.');
          return;
        }
        if (voucherApplied) {
          setVoucherAppliedState(false);
          showToast('Switched to Page Credits discount (cannot stack with University Voucher).');
        }
      }
      setUsePageCreditsState(val);
    },
    [showToast, user.pageCredits, voucherApplied]
  );

  const setVoucherApplied = useCallback(
    (val: boolean) => {
      if (val && usePageCredits) {
        setUsePageCreditsState(false);
        showToast('Switched to University Discount (cannot stack with Page Credits).');
      }
      setVoucherAppliedState(val);
    },
    [showToast, usePageCredits]
  );

  const placeOrder = useCallback(
    (
      recipientOverride?: Partial<UserProfile> & {
        paymentMethod?: PaymentMethodType;
        carrier?: ShippingCarrierType;
      }
    ) => {
      if (cart.length === 0) {
        showToast('Your cart is empty. Add a book before checking out.');
        throw new Error('Cannot place an order with an empty cart.');
      }

      const subtotal = cart.reduce((sum, c) => sum + c.book.priceEgp * c.quantity, 0);
      const courierFee = 45;

      // Enforce business rule: University discount and Page Credits discount cannot be stacked.
      const applyUniversityDiscount = Boolean(voucherApplied);
      const applyCreditDiscount = !applyUniversityDiscount && Boolean(usePageCredits) && user.pageCredits > 0;

      const discount = applyUniversityDiscount ? Math.round(subtotal * 0.1) : 0;
      const creditDeduction = applyCreditDiscount ? Math.min(40, user.pageCredits) : 0;
      const total = Math.max(0, subtotal + courierFee - discount - creditDeduction);
      const orderNum = Math.floor(9045 + Math.random() * 900);
      const carrier = recipientOverride?.carrier || 'Bosta';
      const newOrder: OrderRecord = {
        id: `#FSL-ORD-${orderNum}`,
        placedAt: 'Just now',
        status: 'In Transit',
        buyerName: recipientOverride?.name || user.name,
        buyerScore: '98% (13 orders)',
        items: cart.map((c) => ({
          title: c.book.title,
          arabicTitle: c.book.arabicTitle,
          author: c.book.author,
          publisher: c.book.publisher,
          conditionGrade: c.book.conditionGrade,
          sellerName: c.book.sellerName,
          hub: c.book.hub,
          priceEgp: c.book.priceEgp,
          coverStyle: c.book.coverStyle,
          coverImage: c.book.coverImage,
        })),
        subtotalEgp: subtotal,
        courierFeeEgp: courierFee,
        discountEgp: discount + creditDeduction,
        totalEgp: total,
        courierName: `${carrier} Courier · Capt. Tamer`,
        courierId: `#${carrier.slice(0, 2).toUpperCase()}-${orderNum}`,
        hub: `${recipientOverride?.district || user.district} Hub`,
        etaText: 'Tomorrow, 2:00 PM – 6:00 PM (Cairo Local Time)',
        otpCode: String(Math.floor(1000 + Math.random() * 9000)),
        stage: 1,
        paymentMethod: recipientOverride?.paymentMethod || 'Cash on Delivery (COD)',
      };
      setOrders((prev) => [newOrder, ...prev]);
      if (creditDeduction > 0) {
        setUser((prev) => {
          const nextCredits = Math.max(0, prev.pageCredits - creditDeduction);
          if (isFirebaseConfigured && prev.uid) {
            void syncCustomerProfileToFirestore(prev.uid, { page_credits: nextCredits });
          }
          return { ...prev, pageCredits: nextCredits };
        });
      }
      setCart([]);
      setUsePageCreditsState(false);
      showToast(`Order ${newOrder.id} placed via ${carrier} with 15-min doorstep inspection`);
      return newOrder;
    },
    [cart, showToast, usePageCredits, user.district, user.name, user.pageCredits, voucherApplied]
  );

  const updateExchangeStatus = useCallback(
    (id: string, status: ExchangeOffer['status']) => {
      setExchangeOffers((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
      showToast(`Exchange offer ${id} marked as ${status}`);
    },
    [showToast]
  );

  const proposeExchange = useCallback(
    (offer: ExchangeOffer) => {
      setExchangeOffers((prev) => [offer, ...prev]);
      showToast(`1:1 Exchange offer ${offer.id} sent to ${offer.peerName}`);
    },
    [showToast]
  );

  const addReview = useCallback(
    (bookId: string, rating: number, comment: string) => {
      const rev: BookReview = {
        id: `rev-${Date.now()}`,
        bookId,
        customerName: user.name,
        customerHandle: user.handle,
        rating,
        comment,
        createdAt: new Date().toISOString().slice(0, 10),
      };
      setReviews((prev) => [rev, ...prev]);
      showToast('Review published to book record');
    },
    [showToast, user.handle, user.name]
  );

  const addAddress = useCallback(
    (addr: Omit<CustomerAddress, 'id'>) => {
      const next: CustomerAddress = { ...addr, id: `addr-${Date.now()}` };
      setAddresses((prev) =>
        addr.isDefault
          ? [next, ...prev.map((a) => ({ ...a, isDefault: false }))]
          : [...prev, next]
      );
      showToast('Delivery address saved');
    },
    [showToast]
  );

  const removeAddress = useCallback(
    (id: string) => {
      setAddresses((prev) => prev.filter((a) => a.id !== id));
      showToast('Address removed');
    },
    [showToast]
  );

  const setDefaultAddress = useCallback(
    (id: string) => {
      setAddresses((prev) => prev.map((a) => ({ ...a, isDefault: a.id === id })));
      showToast('Default delivery address updated');
    },
    [showToast]
  );

  const updateAdminUserStatus = useCallback(
    (id: string, status: AdminUserRecord['status']) => {
      setAdminUsers((prev) => prev.map((u) => (u.id === id ? { ...u, status } : u)));
      showToast(`User ${id} status updated to ${status}`);
    },
    [showToast]
  );

  const resolveDispute = useCallback(
    (id: string, status: DisputeReport['status'], note: string) => {
      setDisputes((prev) =>
        prev.map((d) =>
          d.id === id
            ? {
                ...d,
                status,
                auditLogs: [
                  ...d.auditLogs,
                  {
                    time: 'Just now',
                    text: `Adjudicator ruling (${status}): ${note || 'Verified via courier evidence.'}`,
                  },
                ],
              }
            : d
        )
      );
      showToast(`Dispute ${id} updated to ${status}`);
    },
    [showToast]
  );

  const resetDatabaseToSeed = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    const fresh = createInitialState();
    setUser(fresh.user);
    setBooks(fresh.books);
    setWishlistIds(fresh.wishlistIds);
    setCart(fresh.cart);
    setOrders(fresh.orders);
    setExchangeOffers(fresh.exchangeOffers);
    setReviews(fresh.reviews);
    setAddresses(fresh.addresses);
    setAdminUsers(fresh.adminUsers);
    setDisputes(fresh.disputes);
    showToast('Database reset to FASL_Database_SQL.sql seed');
  }, [showToast]);

  const value = useMemo(
    () => ({
      language,
      toggleLanguage,
      searchQuery,
      setSearchQuery,
      firebaseEnabled: isFirebaseConfigured,
      authLoading,
      user,
      updateUser,
      signIn,
      registerAccount,
      signInWithGoogle,
      signOut,
      books,
      addBookListing,
      updateBookListing,
      toggleListingStatus,
      deleteListing,
      wishlistIds,
      toggleWishlist,
      cart,
      addToCart,
      removeFromCart,
      usePageCredits,
      setUsePageCredits,
      voucherApplied,
      setVoucherApplied,
      orders,
      placeOrder,
      exchangeOffers,
      updateExchangeStatus,
      proposeExchange,
      reviews,
      addReview,
      addresses,
      addAddress,
      removeAddress,
      setDefaultAddress,
      adminUsers,
      updateAdminUserStatus,
      disputes,
      resolveDispute,
      resetDatabaseToSeed,
      toast,
      showToast,
    }),
    [
      language,
      toggleLanguage,
      searchQuery,
      authLoading,
      user,
      updateUser,
      signIn,
      registerAccount,
      signInWithGoogle,
      signOut,
      books,
      addBookListing,
      updateBookListing,
      toggleListingStatus,
      deleteListing,
      wishlistIds,
      toggleWishlist,
      cart,
      addToCart,
      removeFromCart,
      usePageCredits,
      setUsePageCredits,
      voucherApplied,
      setVoucherApplied,
      orders,
      placeOrder,
      exchangeOffers,
      updateExchangeStatus,
      proposeExchange,
      reviews,
      addReview,
      addresses,
      addAddress,
      removeAddress,
      setDefaultAddress,
      adminUsers,
      updateAdminUserStatus,
      disputes,
      resolveDispute,
      resetDatabaseToSeed,
      toast,
      showToast,
    ]
  );

  return <FaslContext.Provider value={value}>{children}</FaslContext.Provider>;
}

export function useFasl() {
  const ctx = useContext(FaslContext);
  if (!ctx) throw new Error('useFasl must be used inside FaslProvider');
  return ctx;
}
