import { assetUrl } from '../lib/asset';
import type {
  AdminUserRecord,
  BookItem,
  BookReview,
  ConditionTier,
  CustomerAddress,
  ExchangeOffer,
  OrderRecord,
} from '../types/fasl';

export interface SqlCustomer {
  customer_id: number;
  full_name: string;
  email: string;
  phone: string;
  university: string;
  created_at: string;
}

export interface SqlAddress {
  address_id: number;
  customer_id: number;
  recipient_name: string;
  phone: string;
  street_address: string;
  city: string;
  governorate: string;
  postal_code: string;
}

export interface SqlCategory {
  category_id: number;
  category_name: string;
  description: string;
}

export interface SqlProduct {
  product_id: number;
  seller_id: number;
  title: string;
  author: string;
  isbn: string;
  description: string;
  book_condition: 'new' | 'like_new' | 'very_good' | 'good' | 'acceptable' | 'poor';
  price: number;
  stock_quantity: number;
  listing_status: 'available' | 'reserved' | 'sold' | 'unavailable' | 'removed';
  created_at: string;
}

export interface SqlOrder {
  order_id: number;
  customer_id: number;
  shipping_address_id: number;
  order_date: string;
  order_status: 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled' | 'completed' | 'returned';
  subtotal: number;
  total_amount: number;
}

export interface SqlOrderItem {
  order_item_id: number;
  order_id: number;
  product_id: number;
  quantity: number;
  unit_price: number;
  line_total: number;
}

export interface SqlPayment {
  payment_id: number;
  order_id: number;
  payment_method: 'cash_on_delivery' | 'card' | 'mobile_wallet' | 'bank_transfer';
  payment_status: boolean;
  amount: number;
  transaction_reference: string | null;
}

export interface SqlShipment {
  shipment_id: number;
  order_id: number;
  carrier: 'Bosta' | 'Aramex' | 'Mylerz';
  tracking_number: string | null;
  shipping_fee: number;
  shipment_status: 'pending' | 'processing' | 'shipped' | 'in_transit' | 'delivered' | 'failed' | 'returned';
}

export interface SqlReview {
  review_id: number;
  customer_id: number;
  product_id: number;
  rating: number;
  comment: string;
  created_at: string;
}

export interface SqlExchangeOffer {
  exchange_id: number;
  requester_customer_id: number;
  recipient_customer_id: number;
  offered_product_id: number;
  requested_product_id: number;
  cash_adjustment: number;
  exchange_status: 'pending' | 'accepted' | 'rejected' | 'cancelled' | 'completed';
  created_at: string;
}

export const SQL_CUSTOMERS: SqlCustomer[] = [
  { customer_id: 1, full_name: 'Mariam Hassan', email: 'mariam.hassan@example.com', phone: '01010001001', university: 'Minya University (جامعة المنيا)', created_at: '2025-09-02' },
  { customer_id: 2, full_name: 'Omar Khaled', email: 'omar.khaled@example.com', phone: '01010001002', university: 'Cairo University', created_at: '2025-09-05' },
  { customer_id: 3, full_name: 'Salma Youssef', email: 'salma.youssef@example.com', phone: '01010001003', university: 'Minya University (جامعة المنيا)', created_at: '2025-09-11' },
  { customer_id: 4, full_name: 'Youssef Adel', email: 'youssef.adel@example.com', phone: '01010001004', university: 'Alexandria University', created_at: '2025-09-15' },
  { customer_id: 5, full_name: 'Nour Ahmed', email: 'nour.ahmed@example.com', phone: '01010001005', university: 'Mansoura University', created_at: '2025-09-20' },
  { customer_id: 6, full_name: 'Karim Mostafa', email: 'karim.mostafa@example.com', phone: '01010001006', university: 'Tanta University', created_at: '2025-09-28' },
  { customer_id: 7, full_name: 'Farah Ibrahim', email: 'farah.ibrahim@example.com', phone: '01010001007', university: 'Zagazig University', created_at: '2025-10-03' },
  { customer_id: 8, full_name: 'Adam Samir', email: 'adam.samir@example.com', phone: '01010001008', university: 'Suez Canal University', created_at: '2025-10-07' },
  { customer_id: 9, full_name: 'Jana Mahmoud', email: 'jana.mahmoud@example.com', phone: '01010001009', university: 'Ain Shams University', created_at: '2025-10-14' },
  { customer_id: 10, full_name: 'Ziad Tarek', email: 'ziad.tarek@example.com', phone: '01010001010', university: 'Alexandria University', created_at: '2025-10-19' },
  { customer_id: 11, full_name: 'Malak Fathy', email: 'malak.fathy@example.com', phone: '01010001011', university: 'Minya University (جامعة المنيا)', created_at: '2025-11-01' },
  { customer_id: 12, full_name: 'Seif Ashraf', email: 'seif.ashraf@example.com', phone: '01010001012', university: 'Helwan University', created_at: '2025-11-08' },
  { customer_id: 13, full_name: 'Huda Samy', email: 'huda.samy@example.com', phone: '01010001013', university: 'Assiut University', created_at: '2025-12-02' },
];

export const SQL_ADDRESSES: SqlAddress[] = [
  { address_id: 1, customer_id: 1, recipient_name: 'Mariam Hassan', phone: '01010001001', street_address: '12 El Thawra Street, Heliopolis', city: 'Cairo', governorate: 'Cairo', postal_code: '21501' },
  { address_id: 2, customer_id: 1, recipient_name: 'Mariam Hassan', phone: '01010001001', street_address: '8 Abbas El Akkad Street, Nasr City', city: 'Cairo', governorate: 'Cairo', postal_code: '21502' },
  { address_id: 3, customer_id: 2, recipient_name: 'Omar Khaled', phone: '01010001002', street_address: '21 Tahrir Street, Dokki', city: 'Giza', governorate: 'Giza', postal_code: '21503' },
  { address_id: 4, customer_id: 2, recipient_name: 'Omar Khaled', phone: '01010001002', street_address: '5 Syria Street, Mohandessin', city: 'Giza', governorate: 'Giza', postal_code: '21504' },
  { address_id: 5, customer_id: 3, recipient_name: 'Salma Youssef', phone: '01010001003', street_address: '17 Road 9, Maadi', city: 'Cairo', governorate: 'Cairo', postal_code: '21505' },
  { address_id: 6, customer_id: 3, recipient_name: 'Salma Youssef', phone: '01010001003', street_address: '40 North 90 Street, New Cairo', city: 'Cairo', governorate: 'Cairo', postal_code: '21506' },
  { address_id: 7, customer_id: 4, recipient_name: 'Youssef Adel', phone: '01010001004', street_address: '14 Mostafa Kamel Street, Smouha', city: 'Alexandria', governorate: 'Alexandria', postal_code: '21507' },
  { address_id: 8, customer_id: 4, recipient_name: 'Youssef Adel', phone: '01010001004', street_address: '6 Abu Qir Street, Sidi Gaber', city: 'Alexandria', governorate: 'Alexandria', postal_code: '21508' },
  { address_id: 9, customer_id: 5, recipient_name: 'Nour Ahmed', phone: '01010001005', street_address: '3 El Gomhoria Street, Mansoura', city: 'Mansoura', governorate: 'Dakahlia', postal_code: '21509' },
  { address_id: 10, customer_id: 5, recipient_name: 'Nour Ahmed', phone: '01010001005', street_address: '19 El Geish Street, Talkha', city: 'Dakahlia', governorate: 'Dakahlia', postal_code: '21510' },
  { address_id: 11, customer_id: 6, recipient_name: 'Karim Mostafa', phone: '01010001006', street_address: '22 Saad Zaghloul Street, Tanta', city: 'Tanta', governorate: 'Gharbia', postal_code: '21511' },
  { address_id: 12, customer_id: 6, recipient_name: 'Karim Mostafa', phone: '01010001006', street_address: '11 Port Said Street, Kafr El Zayat', city: 'Gharbia', governorate: 'Gharbia', postal_code: '21512' },
];

export const SQL_CATEGORIES: SqlCategory[] = [
  { category_id: 1, category_name: 'Fiction', description: 'Novels and literary fiction.' },
  { category_id: 2, category_name: 'Mystery & Thriller', description: 'Detective fiction, suspense, and crime novels.' },
  { category_id: 3, category_name: 'Fantasy & Science Fiction', description: 'Speculative fiction and imaginative worlds.' },
  { category_id: 4, category_name: 'Science', description: 'Popular science and scientific nonfiction.' },
  { category_id: 5, category_name: 'History & Biography', description: 'History, memoirs, and biographies.' },
  { category_id: 6, category_name: 'Self-Development', description: 'Personal growth, habits, and productivity.' },
  { category_id: 7, category_name: 'Children’s Literature', description: 'Books written for children and young readers.' },
  { category_id: 8, category_name: 'Philosophy', description: 'Books about ideas, meaning, and ethics.' },
  { category_id: 9, category_name: 'Economics & Finance', description: 'Personal finance, economics, and money.' },
  { category_id: 10, category_name: 'Education', description: 'Learning, study, and educational nonfiction.' },
];

export const SQL_PRODUCTS: SqlProduct[] = [
  { product_id: 1, seller_id: 1, title: 'The Alchemist', author: 'Paulo Coelho', isbn: '9780061122415', description: 'A fable about following a personal dream.', book_condition: 'good', price: 145, stock_quantity: 3, listing_status: 'available', created_at: '2025-10-01' },
  { product_id: 2, seller_id: 2, title: 'Animal Farm', author: 'George Orwell', isbn: '9780451526342', description: 'A satirical novella about power and society.', book_condition: 'very_good', price: 95, stock_quantity: 5, listing_status: 'available', created_at: '2025-10-04' },
  { product_id: 3, seller_id: 3, title: 'The Kite Runner', author: 'Khaled Hosseini', isbn: '9781594631931', description: 'A novel of friendship, memory, and redemption.', book_condition: 'good', price: 210, stock_quantity: 3, listing_status: 'available', created_at: '2025-10-06' },
  { product_id: 4, seller_id: 4, title: 'And Then There Were None', author: 'Agatha Christie', isbn: '9780062073488', description: 'A classic locked-room mystery.', book_condition: 'like_new', price: 180, stock_quantity: 5, listing_status: 'available', created_at: '2025-10-09' },
  { product_id: 5, seller_id: 5, title: 'Murder on the Orient Express', author: 'Agatha Christie', isbn: '9780062693662', description: 'A detective investigates a train murder.', book_condition: 'good', price: 195, stock_quantity: 3, listing_status: 'available', created_at: '2025-10-12' },
  { product_id: 6, seller_id: 6, title: 'The Hobbit', author: 'J. R. R. Tolkien', isbn: '9780547928227', description: 'A fantasy adventure through Middle-earth.', book_condition: 'very_good', price: 260, stock_quantity: 5, listing_status: 'available', created_at: '2025-10-15' },
  { product_id: 7, seller_id: 7, title: 'Harry Potter and the Sorcerer’s Stone', author: 'J. K. Rowling', isbn: '9780590353427', description: 'The first adventure at Hogwarts.', book_condition: 'good', price: 280, stock_quantity: 3, listing_status: 'available', created_at: '2025-10-18' },
  { product_id: 8, seller_id: 8, title: 'A Game of Thrones', author: 'George R. R. Martin', isbn: '9780553593716', description: 'Political intrigue in a fantasy kingdom.', book_condition: 'acceptable', price: 320, stock_quantity: 5, listing_status: 'available', created_at: '2025-10-21' },
  { product_id: 9, seller_id: 9, title: 'A Brief History of Time', author: 'Stephen Hawking', isbn: '9780553380163', description: 'An accessible introduction to cosmology.', book_condition: 'good', price: 240, stock_quantity: 5, listing_status: 'available', created_at: '2025-10-24' },
  { product_id: 10, seller_id: 10, title: 'Cosmos', author: 'Carl Sagan', isbn: '9780345539434', description: 'A journey through the universe and science.', book_condition: 'very_good', price: 250, stock_quantity: 2, listing_status: 'available', created_at: '2025-10-27' },
  { product_id: 11, seller_id: 11, title: 'Sapiens', author: 'Yuval Noah Harari', isbn: '9780062316097', description: 'A broad history of humankind.', book_condition: 'good', price: 330, stock_quantity: 3, listing_status: 'available', created_at: '2025-10-30' },
  { product_id: 12, seller_id: 12, title: 'A Short History of Nearly Everything', author: 'Bill Bryson', isbn: '9780767908184', description: 'Science stories from the origins of the universe onward.', book_condition: 'acceptable', price: 300, stock_quantity: 5, listing_status: 'available', created_at: '2025-11-02' },
  { product_id: 13, seller_id: 1, title: 'Atomic Habits', author: 'James Clear', isbn: '9780735211292', description: 'Practical guidance on building lasting habits.', book_condition: 'like_new', price: 290, stock_quantity: 5, listing_status: 'available', created_at: '2025-11-05' },
  { product_id: 14, seller_id: 2, title: 'Deep Work', author: 'Cal Newport', isbn: '9781455586691', description: 'A guide to focused, distraction-free work.', book_condition: 'good', price: 275, stock_quantity: 3, listing_status: 'available', created_at: '2025-11-08' },
  { product_id: 15, seller_id: 3, title: 'The Psychology of Money', author: 'Morgan Housel', isbn: '9780857197689', description: 'Stories about behavior and financial decisions.', book_condition: 'very_good', price: 245, stock_quantity: 3, listing_status: 'available', created_at: '2025-11-11' },
  { product_id: 16, seller_id: 4, title: 'Think Again', author: 'Adam Grant', isbn: '9781984878106', description: 'A book about rethinking assumptions and ideas.', book_condition: 'good', price: 265, stock_quantity: 5, listing_status: 'available', created_at: '2025-11-14' },
  { product_id: 17, seller_id: 5, title: 'The Little Prince', author: 'Antoine de Saint-Exupéry', isbn: '9780156012195', description: 'A philosophical tale for readers of all ages.', book_condition: 'good', price: 110, stock_quantity: 5, listing_status: 'available', created_at: '2025-11-17' },
  { product_id: 18, seller_id: 6, title: 'Pride and Prejudice', author: 'Jane Austen', isbn: '9780141439518', description: 'A classic novel of manners and relationships.', book_condition: 'very_good', price: 160, stock_quantity: 2, listing_status: 'available', created_at: '2025-11-20' },
  { product_id: 19, seller_id: 7, title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', isbn: '9780743273565', description: 'A portrait of ambition and the Jazz Age.', book_condition: 'acceptable', price: 140, stock_quantity: 5, listing_status: 'available', created_at: '2025-11-23' },
  { product_id: 20, seller_id: 8, title: 'To Kill a Mockingbird', author: 'Harper Lee', isbn: '9780060935467', description: 'A novel exploring justice and childhood.', book_condition: 'good', price: 175, stock_quantity: 5, listing_status: 'available', created_at: '2025-11-26' },
  { product_id: 21, seller_id: 9, title: 'The Book Thief', author: 'Markus Zusak', isbn: '9780375842207', description: 'A story of a young girl in wartime Germany.', book_condition: 'like_new', price: 230, stock_quantity: 5, listing_status: 'available', created_at: '2025-11-29' },
  { product_id: 22, seller_id: 10, title: 'Dune', author: 'Frank Herbert', isbn: '9780441172719', description: 'A science-fiction epic set on a desert planet.', book_condition: 'good', price: 310, stock_quantity: 5, listing_status: 'available', created_at: '2025-12-02' },
  { product_id: 23, seller_id: 11, title: 'The Midnight Library', author: 'Matt Haig', isbn: '9780525559474', description: 'A novel about choices and possible lives.', book_condition: 'very_good', price: 220, stock_quantity: 5, listing_status: 'available', created_at: '2025-12-05' },
  { product_id: 24, seller_id: 12, title: 'Educated', author: 'Tara Westover', isbn: '9780399590504', description: 'A memoir about education and self-invention.', book_condition: 'good', price: 280, stock_quantity: 3, listing_status: 'available', created_at: '2025-12-08' },
];

export const SQL_PRODUCT_CATEGORIES: [number, number][] = [
  [1, 1], [1, 6], [1, 8],
  [2, 1], [2, 5], [2, 8],
  [3, 1], [3, 5],
  [4, 2],
  [5, 2],
  [6, 3], [6, 7],
  [7, 3], [7, 7],
  [8, 3],
  [9, 4], [9, 10],
  [10, 4], [10, 10],
  [11, 5], [11, 4], [11, 8],
  [12, 4], [12, 10],
  [13, 6], [13, 10],
  [14, 6], [14, 10],
  [15, 6], [15, 9],
  [16, 6], [16, 8], [16, 10],
  [17, 1], [17, 3], [17, 7],
  [18, 1],
  [19, 1], [19, 9],
  [20, 1], [20, 10],
  [21, 1], [21, 5],
  [22, 3], [22, 8],
  [23, 1], [23, 3], [23, 8],
  [24, 5], [24, 6], [24, 10],
];

export const SQL_ORDERS: SqlOrder[] = [
  { order_id: 1, customer_id: 1, shipping_address_id: 1, order_date: '2026-01-08', order_status: 'delivered', subtotal: 240, total_amount: 275 },
  { order_id: 2, customer_id: 2, shipping_address_id: 3, order_date: '2026-02-12', order_status: 'delivered', subtotal: 390, total_amount: 430 },
  { order_id: 3, customer_id: 3, shipping_address_id: 5, order_date: '2026-03-03', order_status: 'delivered', subtotal: 455, total_amount: 490 },
  { order_id: 4, customer_id: 4, shipping_address_id: 7, order_date: '2026-03-17', order_status: 'delivered', subtotal: 600, total_amount: 650 },
  { order_id: 5, customer_id: 5, shipping_address_id: 9, order_date: '2026-04-22', order_status: 'delivered', subtotal: 490, total_amount: 530 },
  { order_id: 6, customer_id: 6, shipping_address_id: 11, order_date: '2026-05-11', order_status: 'delivered', subtotal: 630, total_amount: 675 },
  { order_id: 7, customer_id: 7, shipping_address_id: 13, order_date: '2026-06-05', order_status: 'delivered', subtotal: 565, total_amount: 600 },
  { order_id: 8, customer_id: 8, shipping_address_id: 15, order_date: '2026-06-20', order_status: 'delivered', subtotal: 510, total_amount: 545 },
  { order_id: 9, customer_id: 9, shipping_address_id: 17, order_date: '2026-07-13', order_status: 'shipped', subtotal: 270, total_amount: 305 },
  { order_id: 10, customer_id: 10, shipping_address_id: 19, order_date: '2026-08-01', order_status: 'delivered', subtotal: 355, total_amount: 390 },
  { order_id: 11, customer_id: 11, shipping_address_id: 21, order_date: '2026-08-27', order_status: 'pending', subtotal: 290, total_amount: 335 },
  { order_id: 12, customer_id: 12, shipping_address_id: 23, order_date: '2026-09-06', order_status: 'delivered', subtotal: 460, total_amount: 500 },
  { order_id: 13, customer_id: 1, shipping_address_id: 1, order_date: '2026-09-21', order_status: 'delivered', subtotal: 500, total_amount: 535 },
  { order_id: 14, customer_id: 3, shipping_address_id: 5, order_date: '2026-10-12', order_status: 'processing', subtotal: 620, total_amount: 660 },
  { order_id: 15, customer_id: 5, shipping_address_id: 9, order_date: '2026-10-24', order_status: 'pending', subtotal: 355, total_amount: 390 },
];

export const SQL_ORDER_ITEMS: SqlOrderItem[] = [
  { order_item_id: 1, order_id: 1, product_id: 1, quantity: 1, unit_price: 145, line_total: 145 },
  { order_item_id: 2, order_id: 1, product_id: 2, quantity: 1, unit_price: 95, line_total: 95 },
  { order_item_id: 3, order_id: 2, product_id: 3, quantity: 1, unit_price: 210, line_total: 210 },
  { order_item_id: 4, order_id: 2, product_id: 4, quantity: 1, unit_price: 180, line_total: 180 },
  { order_item_id: 5, order_id: 3, product_id: 5, quantity: 1, unit_price: 195, line_total: 195 },
  { order_item_id: 6, order_id: 3, product_id: 6, quantity: 1, unit_price: 260, line_total: 260 },
  { order_item_id: 7, order_id: 4, product_id: 7, quantity: 1, unit_price: 280, line_total: 280 },
  { order_item_id: 8, order_id: 4, product_id: 8, quantity: 1, unit_price: 320, line_total: 320 },
  { order_item_id: 9, order_id: 5, product_id: 9, quantity: 1, unit_price: 240, line_total: 240 },
  { order_item_id: 10, order_id: 5, product_id: 10, quantity: 1, unit_price: 250, line_total: 250 },
  { order_item_id: 11, order_id: 6, product_id: 11, quantity: 1, unit_price: 330, line_total: 330 },
  { order_item_id: 12, order_id: 6, product_id: 12, quantity: 1, unit_price: 300, line_total: 300 },
  { order_item_id: 13, order_id: 7, product_id: 13, quantity: 1, unit_price: 290, line_total: 290 },
  { order_item_id: 14, order_id: 7, product_id: 14, quantity: 1, unit_price: 275, line_total: 275 },
  { order_item_id: 15, order_id: 8, product_id: 15, quantity: 1, unit_price: 245, line_total: 245 },
  { order_item_id: 16, order_id: 8, product_id: 16, quantity: 1, unit_price: 265, line_total: 265 },
  { order_item_id: 17, order_id: 9, product_id: 17, quantity: 1, unit_price: 110, line_total: 110 },
  { order_item_id: 18, order_id: 9, product_id: 18, quantity: 1, unit_price: 160, line_total: 160 },
  { order_item_id: 19, order_id: 10, product_id: 1, quantity: 1, unit_price: 145, line_total: 145 },
  { order_item_id: 20, order_id: 10, product_id: 3, quantity: 1, unit_price: 210, line_total: 210 },
  { order_item_id: 21, order_id: 11, product_id: 2, quantity: 1, unit_price: 95, line_total: 95 },
  { order_item_id: 22, order_id: 11, product_id: 5, quantity: 1, unit_price: 195, line_total: 195 },
  { order_item_id: 23, order_id: 12, product_id: 4, quantity: 1, unit_price: 180, line_total: 180 },
  { order_item_id: 24, order_id: 12, product_id: 7, quantity: 1, unit_price: 280, line_total: 280 },
  { order_item_id: 25, order_id: 13, product_id: 6, quantity: 1, unit_price: 260, line_total: 260 },
  { order_item_id: 26, order_id: 13, product_id: 9, quantity: 1, unit_price: 240, line_total: 240 },
  { order_item_id: 27, order_id: 14, product_id: 11, quantity: 1, unit_price: 330, line_total: 330 },
  { order_item_id: 28, order_id: 14, product_id: 13, quantity: 1, unit_price: 290, line_total: 290 },
  { order_item_id: 29, order_id: 15, product_id: 15, quantity: 1, unit_price: 245, line_total: 245 },
  { order_item_id: 30, order_id: 15, product_id: 17, quantity: 1, unit_price: 110, line_total: 110 },
];

export const SQL_PAYMENTS: SqlPayment[] = [
  { payment_id: 1, order_id: 1, payment_method: 'cash_on_delivery', payment_status: true, amount: 275, transaction_reference: null },
  { payment_id: 2, order_id: 2, payment_method: 'card', payment_status: true, amount: 430, transaction_reference: 'FASL-PAY-20260002' },
  { payment_id: 3, order_id: 3, payment_method: 'mobile_wallet', payment_status: true, amount: 490, transaction_reference: 'FASL-PAY-20260003' },
  { payment_id: 4, order_id: 4, payment_method: 'card', payment_status: true, amount: 650, transaction_reference: 'FASL-PAY-20260004' },
  { payment_id: 5, order_id: 5, payment_method: 'cash_on_delivery', payment_status: true, amount: 530, transaction_reference: null },
  { payment_id: 6, order_id: 6, payment_method: 'mobile_wallet', payment_status: true, amount: 675, transaction_reference: 'FASL-PAY-20260006' },
  { payment_id: 7, order_id: 7, payment_method: 'card', payment_status: true, amount: 600, transaction_reference: 'FASL-PAY-20260007' },
  { payment_id: 8, order_id: 8, payment_method: 'bank_transfer', payment_status: true, amount: 545, transaction_reference: 'FASL-PAY-20260008' },
  { payment_id: 9, order_id: 9, payment_method: 'cash_on_delivery', payment_status: true, amount: 305, transaction_reference: null },
  { payment_id: 10, order_id: 10, payment_method: 'card', payment_status: true, amount: 390, transaction_reference: 'FASL-PAY-20260010' },
  { payment_id: 11, order_id: 11, payment_method: 'cash_on_delivery', payment_status: false, amount: 335, transaction_reference: null },
  { payment_id: 12, order_id: 12, payment_method: 'mobile_wallet', payment_status: true, amount: 500, transaction_reference: 'FASL-PAY-20260012' },
  { payment_id: 13, order_id: 13, payment_method: 'card', payment_status: true, amount: 535, transaction_reference: 'FASL-PAY-20260013' },
  { payment_id: 14, order_id: 14, payment_method: 'mobile_wallet', payment_status: true, amount: 660, transaction_reference: 'FASL-PAY-20260014' },
  { payment_id: 15, order_id: 15, payment_method: 'cash_on_delivery', payment_status: false, amount: 390, transaction_reference: null },
];

export const SQL_SHIPMENTS: SqlShipment[] = [
  { shipment_id: 1, order_id: 1, carrier: 'Bosta', tracking_number: 'BO26000001', shipping_fee: 35, shipment_status: 'delivered' },
  { shipment_id: 2, order_id: 2, carrier: 'Aramex', tracking_number: 'AR26000002', shipping_fee: 40, shipment_status: 'delivered' },
  { shipment_id: 3, order_id: 3, carrier: 'Mylerz', tracking_number: 'MY26000003', shipping_fee: 35, shipment_status: 'delivered' },
  { shipment_id: 4, order_id: 4, carrier: 'Bosta', tracking_number: 'BO26000004', shipping_fee: 50, shipment_status: 'delivered' },
  { shipment_id: 5, order_id: 5, carrier: 'Aramex', tracking_number: 'AR26000005', shipping_fee: 40, shipment_status: 'delivered' },
  { shipment_id: 6, order_id: 6, carrier: 'Mylerz', tracking_number: 'MY26000006', shipping_fee: 45, shipment_status: 'delivered' },
  { shipment_id: 7, order_id: 7, carrier: 'Bosta', tracking_number: 'BO26000007', shipping_fee: 35, shipment_status: 'delivered' },
  { shipment_id: 8, order_id: 8, carrier: 'Aramex', tracking_number: 'AR26000008', shipping_fee: 35, shipment_status: 'delivered' },
  { shipment_id: 9, order_id: 9, carrier: 'Mylerz', tracking_number: 'MY26000009', shipping_fee: 35, shipment_status: 'in_transit' },
  { shipment_id: 10, order_id: 10, carrier: 'Bosta', tracking_number: 'BO26000010', shipping_fee: 35, shipment_status: 'delivered' },
  { shipment_id: 11, order_id: 11, carrier: 'Aramex', tracking_number: null, shipping_fee: 45, shipment_status: 'pending' },
  { shipment_id: 12, order_id: 12, carrier: 'Mylerz', tracking_number: 'MY26000012', shipping_fee: 40, shipment_status: 'delivered' },
  { shipment_id: 13, order_id: 13, carrier: 'Bosta', tracking_number: 'BO26000013', shipping_fee: 35, shipment_status: 'delivered' },
  { shipment_id: 14, order_id: 14, carrier: 'Aramex', tracking_number: null, shipping_fee: 40, shipment_status: 'processing' },
  { shipment_id: 15, order_id: 15, carrier: 'Mylerz', tracking_number: null, shipping_fee: 35, shipment_status: 'pending' },
];

export const SQL_REVIEWS: SqlReview[] = [
  { review_id: 1, customer_id: 1, product_id: 1, rating: 5, comment: 'The copy was in excellent condition.', created_at: '2026-02-02' },
  { review_id: 2, customer_id: 1, product_id: 2, rating: 4, comment: 'A clean copy and quick handoff.', created_at: '2026-02-05' },
  { review_id: 3, customer_id: 2, product_id: 3, rating: 5, comment: 'The listing matched the book received.', created_at: '2026-03-10' },
  { review_id: 4, customer_id: 2, product_id: 4, rating: 4, comment: 'Packed carefully and arrived on time.', created_at: '2026-03-25' },
  { review_id: 5, customer_id: 3, product_id: 5, rating: 5, comment: 'Excellent condition and a fair price.', created_at: '2026-04-28' },
  { review_id: 6, customer_id: 3, product_id: 6, rating: 4, comment: 'A few marks but clearly described.', created_at: '2026-05-16' },
  { review_id: 7, customer_id: 4, product_id: 7, rating: 5, comment: 'Very good seller communication.', created_at: '2026-06-12' },
  { review_id: 8, customer_id: 4, product_id: 8, rating: 4, comment: 'Good value and accurate photos.', created_at: '2026-06-28' },
  { review_id: 9, customer_id: 5, product_id: 9, rating: 5, comment: 'Fast delivery and a well-kept book.', created_at: '2026-07-20' },
  { review_id: 10, customer_id: 5, product_id: 10, rating: 4, comment: 'As described in the listing.', created_at: '2026-08-08' },
  { review_id: 11, customer_id: 6, product_id: 11, rating: 5, comment: 'The book arrived in great condition.', created_at: '2026-08-18' },
  { review_id: 12, customer_id: 6, product_id: 12, rating: 4, comment: 'Helpful seller and smooth order.', created_at: '2026-09-12' },
  { review_id: 13, customer_id: 7, product_id: 13, rating: 5, comment: 'A lovely edition for my collection.', created_at: '2026-09-25' },
  { review_id: 14, customer_id: 7, product_id: 14, rating: 4, comment: 'Clear photos and good packaging.', created_at: '2026-10-02' },
  { review_id: 15, customer_id: 8, product_id: 15, rating: 5, comment: 'Really pleased with this purchase.', created_at: '2026-10-06' },
  { review_id: 16, customer_id: 8, product_id: 16, rating: 4, comment: 'Fair price and prompt replies.', created_at: '2026-10-10' },
  { review_id: 17, customer_id: 9, product_id: 17, rating: 5, comment: 'In better condition than expected.', created_at: '2026-10-14' },
  { review_id: 18, customer_id: 9, product_id: 18, rating: 4, comment: 'Everything went as planned.', created_at: '2026-10-16' },
  { review_id: 19, customer_id: 10, product_id: 1, rating: 5, comment: 'A good experience from start to finish.', created_at: '2026-10-20' },
  { review_id: 20, customer_id: 11, product_id: 2, rating: 4, comment: 'Accurate description and reasonable delivery.', created_at: '2026-10-25' },
];

export const SQL_EXCHANGE_OFFERS: SqlExchangeOffer[] = [
  { exchange_id: 1, requester_customer_id: 1, recipient_customer_id: 2, offered_product_id: 1, requested_product_id: 2, cash_adjustment: 0, exchange_status: 'completed', created_at: '2026-01-01' },
  { exchange_id: 2, requester_customer_id: 3, recipient_customer_id: 4, offered_product_id: 3, requested_product_id: 4, cash_adjustment: 25, exchange_status: 'completed', created_at: '2026-02-02' },
  { exchange_id: 7, requester_customer_id: 1, recipient_customer_id: 2, offered_product_id: 13, requested_product_id: 14, cash_adjustment: 0, exchange_status: 'pending', created_at: '2026-07-07' },
  { exchange_id: 8, requester_customer_id: 3, recipient_customer_id: 4, offered_product_id: 15, requested_product_id: 16, cash_adjustment: 0, exchange_status: 'pending', created_at: '2026-08-08' },
  { exchange_id: 9, requester_customer_id: 5, recipient_customer_id: 6, offered_product_id: 17, requested_product_id: 18, cash_adjustment: 20, exchange_status: 'pending', created_at: '2026-09-09' },
  { exchange_id: 10, requester_customer_id: 7, recipient_customer_id: 8, offered_product_id: 19, requested_product_id: 20, cash_adjustment: 0, exchange_status: 'pending', created_at: '2026-10-10' },
];

const COVER_STYLES: BookItem['coverStyle'][] = [
  'emerald',
  'marigold',
  'obsidian',
  'forest',
  'parchment',
  'leather',
];

const HUBS = [
  'Dokki Hub',
  'Maadi Peer Hub',
  'FASL Maadi Hub',
  'Giza Univ Hub',
  'Zamalek Cultural Hub',
  'Nasr City Hub',
  'New Cairo Hub',
];

function mapSqlCondition(c: SqlProduct['book_condition']): ConditionTier {
  if (c === 'like_new' || c === 'new') return 'Like New';
  if (c === 'very_good') return 'Very Good';
  if (c === 'good') return 'Good';
  return 'Acceptable';
}

function slugifyProduct(title: string, id: number): string {
  return `sql-${id}-${title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`;
}

const CURATED_SQL_PRODUCT_META: Record<
  number,
  { category: string; coverImage: string }
> = {
  1: { category: 'Fiction & Classics', coverImage: assetUrl('/assets/covers/sql-1-the-alchemist.svg') },
  2: { category: 'Fiction & Classics', coverImage: assetUrl('/assets/covers/sql-2-animal-farm.svg') },
  3: { category: 'Fiction & Classics', coverImage: assetUrl('/assets/covers/sql-3-the-kite-runner.svg') },
  9: { category: 'Science & Medicine', coverImage: assetUrl('/assets/covers/sql-9-a-brief-history-of-time.svg') },
  11: { category: 'Science & Medicine', coverImage: assetUrl('/assets/covers/sql-11-sapiens.svg') },
  13: { category: 'Self-Development & Business', coverImage: assetUrl('/assets/covers/sql-13-atomic-habits.svg') },
  14: { category: 'Self-Development & Business', coverImage: assetUrl('/assets/covers/sql-14-deep-work.svg') },
  15: { category: 'Self-Development & Business', coverImage: assetUrl('/assets/covers/sql-15-the-psychology-of-money.svg') },
};

export function buildSqlBooks(): BookItem[] {
  return SQL_PRODUCTS.filter((p) => CURATED_SQL_PRODUCT_META[p.product_id]).map((p) => {
    const seller = SQL_CUSTOMERS.find((c) => c.customer_id === p.seller_id) || SQL_CUSTOMERS[0];
    const addr = SQL_ADDRESSES.find((a) => a.customer_id === p.seller_id);
    const meta = CURATED_SQL_PRODUCT_META[p.product_id];

    const condition = mapSqlCondition(p.book_condition);
    const gradeMap: Record<ConditionTier, string> = {
      'Like New': 'Grade A · Like New',
      'Very Good': 'Grade A- · Very Good',
      Good: 'Grade B · Good',
      Acceptable: 'Grade C · Acceptable',
    };

    return {
      id: slugifyProduct(p.title, p.product_id),
      sqlProductId: p.product_id,
      title: p.title,
      author: p.author,
      publisher: 'FASL Verified Edition',
      edition: 'Pre-Owned Paperback / Hardcover',
      pages: 280 + ((p.product_id * 37) % 260),
      language: 'English',
      isbn: p.isbn,
      category: meta.category,
      categories: [meta.category],
      priceEgp: p.price,
      originalPriceEgp: Math.round(p.price * 1.9),
      pageCredits: Math.min(80, Math.round(p.price * 0.25)),
      condition,
      conditionGrade: gradeMap[condition],
      conditionNote: p.description,
      hub: HUBS[p.product_id % HUBS.length],
      district: addr ? `${addr.city}, ${addr.governorate}` : 'Minya, Egypt',
      sellerId: `sql-cust-${seller.customer_id}`,
      sellerName: seller.full_name,
      sellerHandle: `@${seller.full_name.toLowerCase().replace(/\s+/g, '.')}`,
      sellerUniversity: seller.university,
      sellerRating: Number((4.8 + ((p.product_id % 3) * 0.1)).toFixed(1)),
      sellerTrades: 8 + (p.product_id % 19),
      swapEligible: p.product_id % 4 !== 0,
      coverStyle: COVER_STYLES[p.product_id % COVER_STYLES.length],
      coverBadge: meta.category,
      coverImage: meta.coverImage,
      listingStatus: p.listing_status === 'available' ? 'Active' : 'Sold',
      views: 20 + p.product_id * 3,
      saves: 3 + (p.product_id % 11),
      listedAgo: p.created_at,
      stockQuantity: p.stock_quantity,
    };
  });
}

export function buildSqlOrders(sqlBooks: BookItem[]): OrderRecord[] {
  const paymentLabelMap: Record<SqlPayment['payment_method'], string> = {
    cash_on_delivery: 'Cash on Delivery (COD)',
    card: 'Card (Visa / Mastercard)',
    mobile_wallet: 'Mobile Wallet / InstaPay',
    bank_transfer: 'Bank Transfer',
  };

  return SQL_ORDERS.map((o) => {
    const customer = SQL_CUSTOMERS.find((c) => c.customer_id === o.customer_id) || SQL_CUSTOMERS[0];
    const addr = SQL_ADDRESSES.find((a) => a.address_id === o.shipping_address_id);
    const payment = SQL_PAYMENTS.find((p) => p.order_id === o.order_id);
    const shipment = SQL_SHIPMENTS.find((s) => s.order_id === o.order_id);
    const items = SQL_ORDER_ITEMS.filter((oi) => oi.order_id === o.order_id).map((oi) => {
      const book = sqlBooks.find((b) => b.sqlProductId === oi.product_id) || sqlBooks[0];
      return {
        title: book.title,
        author: book.author,
        publisher: book.publisher,
        conditionGrade: book.conditionGrade,
        sellerName: book.sellerName,
        hub: book.hub,
        priceEgp: oi.unit_price,
        coverStyle: book.coverStyle,
      };
    });

    const statusMap: Record<SqlOrder['order_status'], OrderRecord['status']> = {
      delivered: 'Delivered & Settled',
      completed: 'Delivered & Settled',
      shipped: 'In Transit',
      processing: 'Pending Pickup',
      pending: 'Pending Pickup',
      confirmed: 'Pending Pickup',
      cancelled: 'Disputed',
      returned: 'Disputed',
    };

    return {
      id: `#FSL-SQL-${String(o.order_id).padStart(4, '0')}`,
      placedAt: o.order_date,
      status: statusMap[o.order_status],
      buyerName: customer.full_name,
      buyerScore: '98% Verified',
      items,
      subtotalEgp: o.subtotal,
      courierFeeEgp: shipment?.shipping_fee ?? 35,
      discountEgp: 0,
      totalEgp: o.total_amount,
      courierName: shipment ? `${shipment.carrier} Courier` : 'Bosta Courier',
      courierId: shipment?.tracking_number || `PENDING-${o.order_id}`,
      hub: addr ? `${addr.city} (${addr.governorate})` : 'Cairo Hub',
      etaText: o.order_status === 'delivered' ? `Delivered (${o.order_date})` : 'Scheduled 24–48h dispatch',
      otpCode: String(1000 + ((o.order_id * 317) % 8999)),
      stage: o.order_status === 'delivered' ? 4 : o.order_status === 'shipped' ? 2 : 1,
      paymentMethod: payment ? paymentLabelMap[payment.payment_method] : 'Cash on Delivery (COD)',
    };
  });
}

export function buildSqlReviews(sqlBooks: BookItem[]): BookReview[] {
  return SQL_REVIEWS.map((r) => {
    const customer = SQL_CUSTOMERS.find((c) => c.customer_id === r.customer_id) || SQL_CUSTOMERS[0];
    const book = sqlBooks.find((b) => b.sqlProductId === r.product_id);
    return {
      id: `sql-rev-${r.review_id}`,
      bookId: book ? book.id : `sql-${r.product_id}`,
      customerName: customer.full_name,
      customerHandle: `@${customer.full_name.toLowerCase().replace(/\s+/g, '.')}`,
      rating: r.rating,
      comment: r.comment,
      createdAt: r.created_at,
    };
  });
}

export function buildSqlAdminUsers(): AdminUserRecord[] {
  return SQL_CUSTOMERS.map((c, idx) => ({
    id: `SQL-USR-${String(c.customer_id).padStart(3, '0')}`,
    name: c.full_name,
    handle: `@${c.full_name.toLowerCase().replace(/\s+/g, '.')}`,
    initials: c.full_name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .slice(0, 2)
      .toUpperCase(),
    role: idx % 2 === 0 ? 'Verified Seller' : 'Student Reader',
    university: c.university,
    phone: c.phone,
    email: c.email,
    status: 'Verified',
    activitySummary: `Joined ${c.created_at}`,
    trustScore: 92 + (idx % 8),
  }));
}

export function buildSqlExchangeOffers(sqlBooks: BookItem[]): ExchangeOffer[] {
  const statusMap: Record<SqlExchangeOffer['exchange_status'], ExchangeOffer['status']> = {
    pending: 'Pending',
    accepted: 'Accepted',
    completed: 'Accepted',
    rejected: 'Declined',
    cancelled: 'Cancelled',
  };

  return SQL_EXCHANGE_OFFERS.map((eo) => {
    const req = SQL_CUSTOMERS.find((c) => c.customer_id === eo.requester_customer_id) || SQL_CUSTOMERS[0];
    const rec = SQL_CUSTOMERS.find((c) => c.customer_id === eo.recipient_customer_id) || SQL_CUSTOMERS[1];
    const offered = sqlBooks.find((b) => b.sqlProductId === eo.offered_product_id) || sqlBooks[0];
    const requested = sqlBooks.find((b) => b.sqlProductId === eo.requested_product_id) || sqlBooks[1];
    const initials = rec.full_name
      .split(' ')
      .map((s) => s[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();

    return {
      id: `EX-SQL-${String(eo.exchange_id).padStart(3, '0')}`,
      direction: eo.requester_customer_id % 2 === 1 ? 'sent' : 'received',
      status: statusMap[eo.exchange_status],
      createdAgo: eo.created_at,
      expiresIn: eo.exchange_status === 'pending' ? '48 hours' : 'Settled',
      peerName: rec.full_name,
      peerHandle: `@${rec.full_name.toLowerCase().replace(/\s+/g, '.')}`,
      peerInitials: initials,
      peerAvatarBg: '#1e4d3b',
      peerFaculty: `${req.full_name} ↔ ${rec.full_name}`,
      peerTrustScore: '4.9 ★ Verified',
      preference: 'Cairo Courier Swap',
      yourBook: {
        title: offered.title,
        author: offered.author,
        grade: offered.conditionGrade,
        valueEgp: offered.priceEgp,
        coverStyle: offered.coverStyle,
      },
      peerBook: {
        title: requested.title,
        author: requested.author,
        grade: requested.conditionGrade,
        valueEgp: requested.priceEgp,
        coverStyle: requested.coverStyle,
      },
      deltaLabel: eo.cash_adjustment > 0 ? `+${eo.cash_adjustment} EGP cash adjustment` : 'Even 1:1 Swap',
      message: `SQL Exchange #${eo.exchange_id}: ${offered.title} for ${requested.title}.`,
    };
  });
}

export function buildDefaultAddresses(): CustomerAddress[] {
  return SQL_ADDRESSES.slice(0, 4).map((a, i) => ({
    id: `sql-addr-${a.address_id}`,
    recipientName: a.recipient_name,
    phone: a.phone,
    streetAddress: a.street_address,
    city: a.city,
    governorate: a.governorate,
    postalCode: a.postal_code,
    isDefault: i === 0,
  }));
}

/**
 * Mirrors SQL VIEW `v_monthly_revenue` and Q1 / Q4 analytical queries from FASL_Database_SQL.sql
 */
export function getSqlAnalytics() {
  const paidOrders = SQL_ORDERS.filter((o) => {
    const pay = SQL_PAYMENTS.find((p) => p.order_id === o.order_id);
    return pay?.payment_status === true;
  });

  const totalPaidRevenue = paidOrders.reduce((s, o) => s + o.total_amount, 0);

  const productSalesMap = new Map<number, { title: string; units: number; salesEgp: number }>();
  for (const oi of SQL_ORDER_ITEMS) {
    const prod = SQL_PRODUCTS.find((p) => p.product_id === oi.product_id);
    if (!prod) continue;
    const prev = productSalesMap.get(prod.product_id) || { title: prod.title, units: 0, salesEgp: 0 };
    prev.units += oi.quantity;
    prev.salesEgp += oi.line_total;
    productSalesMap.set(prod.product_id, prev);
  }

  const topSellingBooks = Array.from(productSalesMap.values())
    .sort((a, b) => b.units - a.units || b.salesEgp - a.salesEgp)
    .slice(0, 5);

  const lowStockBooks = SQL_PRODUCTS.filter(
    (p) => p.listing_status === 'available' && p.stock_quantity <= 2
  );

  return {
    totalPaidOrders: paidOrders.length,
    totalPaidRevenue,
    topSellingBooks,
    lowStockBooks,
    totalCustomers: SQL_CUSTOMERS.length,
    totalProducts: SQL_PRODUCTS.length,
  };
}
