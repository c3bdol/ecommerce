# فَصْل (FASL) — سوق الكتب الدائرة في القاهرة والجيزة

منصة ويب لبيع وشراء وتبديل الكتب المستعملة بين الطلاب والقراء في مصر، مبنية بـ
React + TypeScript + Vite.

> **FASL** = «فَصْل» — شعارها: **اشترِ · اقرأ · أعد الدور** (Buy · Read · Recirculate)

الموقع المباشر: <https://c3bdol.github.io/ecommerce/>

---

## الفكرة باختصار

كتاب خلصت قراءته يفضل يتوزّع على رفّ حد تاني. فَصْل بيحوّل ده لمنصة دائرية:

- تتصفح الكتب المتاحة (كتب جامعية، تكنولوجيا، وأدب عربي) من قُرّاء موثّقين.
- تطلبها **الدفع عند الاستلام (COD)** أو **InstaPay**.
- **المندوب بيفتحلك الكتاب 15 دقيقة على باب البيت** وتشوف الصفحات والظهر
  قبل ما تدفع.
- أو تبدّلها **مقابل 1:1** مع قارئ تاني بدون أي عمولة من المنصة.

---

## المميزات

### لقارئ الكتب
| الميزة | الوصف |
| --- | --- |
| تصفّح الكتب | بحث بالعنوان أو المؤلف أو ISBN، تصفية حسب الجامعة والمادة وحالة الكتاب |
| صفحة تفاصيل الكتاب | صور حقيقية، وصف الحالة، السعر، ومؤهل التبديل |
| سلة وشراء | إضافة للكتاب، مراجعة السلة، إتمام الطلب |
| الطلبات | عرض الطلبات وتفاصيلها وحالتها |
| قائمة على البيع | إضافة كتاب جديد للبيع أو التبديل |
| عروض التبديل | تقديم واستقبال عروض التبديل 1:1 |
| الملف الشخصي | البيانات، العناوين، ورصيد **Page Credits** |
| تسجيل / دخول | بالبريد وكلمة المرور أو Google (عبر Firebase Auth) |
| دعم عربي / إنجليزي | واجهة ثنائية اللغة من `src/i18n/translations.ts` |

### لوحة الإدارة (`/admin`)
- **نظرة عامة** (`/admin`) — إحصائيات ولوحة القيادة.
- **المستخدمون** (`/admin/users`).
- **الإعلانات** (`/admin/listings`).
- **الطلبات** (`/admin/orders`).
- **التقارير** (`/admin/reports`).

أدوار المستخدمين المتاحة في النظام: `Student Reader` · `Verified Seller` ·
`Courier Partner` · `Admin Moderator`.

---

## التقنيات

| الطبقة | التقنية |
| --- | --- |
| الواجهة | React 19 + TypeScript |
| البناء | Vite 8 |
| التوجيه | react-router-dom 7 |
| التنسيق | Tailwind CSS 4 ( عبر `@tailwindcss/vite`) |
| البيانات والحسابات | Firebase (Auth + Firestore + Analytics) |
| البيانات الأولية | ملف SQL + بيانات تجريبية في `src/data/` |
| الفحص | Oxlint |

---

## الصفحات (Routes)

| المسار | الصفحة |
| --- | --- |
| `/` | الصفحة الرئيسية |
| `/browse` | تصفّح الكتب |
| `/books/:id` | تفاصيل الكتاب |
| `/cart` | السلة |
| `/checkout` | إتمام الشراء |
| `/login` · `/register` | الدخول والتسجيل |
| `/profile` | الملف الشخصي |
| `/listings` | إعلاناتي |
| `/sell` | إضافة كتاب للبيع |
| `/orders` · `/orders/:id` | طلباتي وتفاصيلها |
| `/exchanges` · `/exchanges/new` | عروض التبديل |
| `/admin/*` | لوحة الإدارة |

---

## قاعدة البيانات

ملف `FASL_Database_SQL.sql` يحتوي مخطط قاعدة البيانات (PostgreSQL) وبيانات
تجريبية. الجداول:

```
role · admin · customer · address · category · product · product_category
cart · cart_item · customer_order · order_item · payment · shipment
review · exchange_offer
```

> ملاحظة: كلمات المرور في البيانات التجريبية **محلية فقط** (placeholders)،
> وحسابات الدخول الحقيقية تُدار عبر Firebase Auth.

---

## التشغيل محليًا

### 1) المتطلبات
- Node.js 22 (أو أحدث)
- npm

### 2) التثبيت

```bash
npm ci
```

### 3) متغيرات البيئة

انسخ ملف الإعدادات واملأ بيانات مشروع Firebase الخاصة بك:

```bash
cp .env.example .env
```

القيم المطلوبة (تُؤخذ من Firebase Console ← Project Settings ← Your apps):

```
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
VITE_FIREBASE_MEASUREMENT_ID=
```

إذا لم تُملأ، تعمل المنصة بالكامل **بدون Firebase** (بيانات تجريبية)، لكن
الدخول والتسجيل سيكونان معطّلين.

### 4) التشغيل

```bash
npm run dev      # خادم التطوير
npm run build    # فحص الأنواع + بناء نسخة الإنتاج في dist/
npm run preview  # معاينة نسخة الإنتاج محليًا
npm run lint     # فحص الكود بـ Oxlint
```

---

## النشر على GitHub Pages

النشر **تلقائي** عبر GitHub Actions:

1. عند الدفع إلى فرع `main`، يشغل workflow الموجود في
   `.github/workflows/deploy.yml`.
2. يثبّت الاعتمادات، ينفّذ `npm run build`، ثم يرفع مجلد `dist/` إلى GitHub Pages.
3. الموقع: <https://c3bdol.github.io/ecommerce/>

نقاط مهمة:

- **`base: '/ecommerce/'`** في `vite.config.ts` مطلوب ليعمل المسار تحت
  مجلد المشروع. غيّره إلى `'/'` لو النشر كان على نطاق مخصّص.
- **`404.html`** موجود كحل بديل لروابط الصفحات الداخلية (SPA) على GitHub Pages،
  فلا يظهر خطأ 404 عند فتح مسار مباشر مثل `/ecommerce/browse`.
- **متغيرات Firebase تُمرَّر كـ GitHub Actions secrets** (إعداد ← Secrets and
  variables ← Actions) — لا تُكتب داخل المستودع أبدًا.

---

## هيكل المشروع

```
├── .github/workflows/deploy.yml   # بناء ونشر على GitHub Pages
├── public/                        الأيقونات وصور الأغلفة
├── src/
│   ├── App.tsx                    # تعريف كل المسارات
│   ├── main.tsx                   # نقطة الدخول
│   ├── components/                # الهيدر والفوتر والأغلفة والقوائم
│   ├── context/FaslContext.tsx    # الحالة العامة للتطبيق
│   ├── data/                      # البيانات التجريبية وبذور SQL
│   ├── i18n/translations.ts       # النصوص عربي / إنجليزي
│   ├── lib/firebase.ts            # تكامل Firebase
│   ├── pages/                     # صفحات المتجر
│   │   └── admin/                 # صفحات لوحة الإدارة
│   └── types/                     # تعريفات TypeScript
├── FASL_Database_SQL.sql          # مخطط قاعدة البيانات + بيانات تجريبية
├── vite.config.ts                 # إعدادات Vite (ومنها base path)
└── 404.html                       # حل بديل للروابط الداخلية على Pages
```

---

## الترخيص

مشروع خاص — جميع الحقوق محفوظة.
