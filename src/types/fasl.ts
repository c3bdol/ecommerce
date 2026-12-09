export type ConditionTier = 'Like New' | 'Very Good' | 'Good' | 'Acceptable';

export type TransactionMode = 'Direct COD' | '1:1 Swap' | 'Page Credits';

export interface BookItem {
  id: string;
  title: string;
  arabicTitle?: string;
  author: string;
  arabicAuthor?: string;
  publisher: string;
  edition: string;
  pages: number;
  language: 'English' | 'Arabic' | 'Bilingual';
  isbn: string;
  category: string;
  courseTag?: string;
  priceEgp: number;
  originalPriceEgp?: number;
  pageCredits: number;
  discountBadge?: string;
  condition: ConditionTier;
  conditionGrade: string;
  conditionNote: string;
  hub: string;
  district: string;
  sellerId: string;
  sellerName: string;
  sellerHandle: string;
  sellerUniversity: string;
  sellerRating: number;
  sellerTrades: number;
  swapEligible: boolean;
  coverStyle: 'emerald' | 'marigold' | 'obsidian' | 'forest' | 'parchment' | 'leather';
  coverBadge?: string;
  coverArabicTag?: string;
  coverImage?: string;
  photos?: string[];
  listingStatus?: 'Active' | 'In Exchange' | 'Sold' | 'Quarantined';
  views?: number;
  saves?: number;
  listedAgo?: string;
  stockQuantity?: number;
  categories?: string[];
  sqlProductId?: number;
}

export interface BookReview {
  id: string;
  bookId: string;
  customerName: string;
  customerHandle?: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface CustomerAddress {
  id: string;
  recipientName: string;
  phone: string;
  streetAddress: string;
  city: string;
  governorate: string;
  postalCode?: string;
  isDefault?: boolean;
}

export type PaymentMethodType =
  | 'Cash on Delivery (COD)'
  | 'Card (Visa / Mastercard)'
  | 'Mobile Wallet / InstaPay'
  | 'Bank Transfer';

export type ShippingCarrierType = 'Bosta' | 'Aramex' | 'Mylerz';

export interface CartItem {
  book: BookItem;
  consignmentId: string;
  quantity: number;
}

export interface OrderRecord {
  id: string;
  placedAt: string;
  status: 'In Transit' | 'Delivered & Settled' | 'Pending Pickup' | 'Escrow Hold' | 'Disputed';
  buyerName: string;
  buyerScore?: string;
  items: {
    title: string;
    arabicTitle?: string;
    author: string;
    publisher: string;
    conditionGrade: string;
    sellerName: string;
    hub: string;
    priceEgp: number;
    coverStyle: BookItem['coverStyle'];
    coverImage?: string;
  }[];
  subtotalEgp: number;
  courierFeeEgp: number;
  discountEgp: number;
  totalEgp: number;
  courierName: string;
  courierId: string;
  hub: string;
  etaText: string;
  otpCode?: string;
  stage?: number;
  paymentMethod: string;
}

export interface ExchangeOffer {
  id: string;
  direction: 'received' | 'sent';
  status: 'Pending' | 'Accepted' | 'Declined' | 'Cancelled';
  createdAgo: string;
  expiresIn: string;
  peerName: string;
  peerHandle: string;
  peerInitials: string;
  peerAvatarBg: string;
  peerFaculty: string;
  peerTrustScore: string;
  preference: string;
  yourBook: {
    title: string;
    author: string;
    grade: string;
    valueEgp: number;
    coverStyle: BookItem['coverStyle'];
  };
  peerBook: {
    title: string;
    author: string;
    grade: string;
    valueEgp: number;
    coverStyle: BookItem['coverStyle'];
    proofPhotos?: string[];
  };
  deltaLabel: string;
  message: string;
}

export interface AdminUserRecord {
  id: string;
  name: string;
  handle: string;
  avatar?: string;
  initials: string;
  role: 'Student Reader' | 'Verified Seller' | 'Courier Partner' | 'Admin Moderator';
  university: string;
  phone: string;
  email: string;
  status: 'Verified' | 'Under Investigation' | 'Suspended' | 'Pending OCR';
  activitySummary: string;
  trustScore: number;
}

export interface DisputeReport {
  id: string;
  orderId: string;
  bookTitle: string;
  edition: string;
  priority: 'Urgent' | 'High' | 'Medium';
  status: 'Open Investigation' | 'Escrow Locked' | 'Resolved' | 'Escalated';
  category: 'Condition Mismatch' | 'Undelivered Book' | 'Counterfeit Suspect' | 'Late Courier';
  claimantName: string;
  claimantQuote: string;
  respondentName: string;
  respondentDefense: string;
  sellerTrustScore: number;
  priorInfractions: string;
  escrowAmountEgp: number;
  hubCorridor: string;
  courierNote: string;
  evidencePhotos: { label: string; src: string }[];
  auditLogs: { time: string; text: string }[];
}
