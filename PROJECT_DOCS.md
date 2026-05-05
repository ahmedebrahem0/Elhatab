# PROJECT DOCUMENTATION
> ملف مرجعي شامل لكل تفاصيل المشاريع الثلاثة

---

## 📌 نظرة عامة

عندنا **3 مشاريع Next.js** بيخدمهم **Backend واحد (Django)**.

| # | اسم المشروع | النوع | البراند |
|---|-------------|-------|---------|
| 1 | `EL_HATAB` | E-commerce Store | Hatab |
| 2 | `DAR` (Eldar) | E-commerce Store | Eldar |
| 3 | Dashboard | Admin Dashboard | - |

---

## 🏗️ المشاريع بالتفصيل

### المشروع 1 و 2 — E-commerce Stores (Hatab & Eldar)

- المشروعين **نفس الـ Folder Structure بالظبط**
- الفرق بينهم **الديزاين والبراند بس** (ألوان، fonts، صور، اسم)
- كل مشروع **فولدر منفصل تماماً**
- بيستخدموا **نفس الـ Backend endpoints**
- كل مشروع بيبعت `website` field في كل API call عشان الـ Backend يعرف هو جاي منين

### المشروع 3 — Dashboard

- لوحة تحكم منفصلة
- بتعرض تفاصيل المشروعين وكل البيانات الخاصة بيهم
- بيستخدم **Wallet و Dashboard endpoints** اللي مش موجودة في الـ Stores
- Structure مختلف عن المشروعين الأوليين

---

## 📁 Folder Structure — Stores (Hatab & Eldar)

```
src/
│   middleware.ts
│
├── app/
│   │   error.tsx
│   │   globals.css
│   │   layout.tsx
│   │   loading.tsx
│   │   manifest.ts
│   │   not-found.tsx
│   │   opengraph-image.tsx
│   │   page.tsx
│   │   robots.ts
│   │   sitemap.ts
│   │
│   ├── (account)/
│   │   │   layout.tsx
│   │   ├── checkout/
│   │   │       loading.tsx
│   │   │       page.tsx
│   │   ├── orders/
│   │   │   │   loading.tsx
│   │   │   │   page.tsx
│   │   │   └── [id]/
│   │   │           loading.tsx
│   │   │           page.tsx
│   │   ├── profile/
│   │   │   │   loading.tsx
│   │   │   │   page.tsx
│   │   │   └── settings/
│   │   │           page.tsx
│   │   └── wishlist/
│   │           loading.tsx
│   │           page.tsx
│   │
│   ├── (auth)/
│   │   │   layout.tsx
│   │   └── login/
│   │           page.tsx
│   │
│   ├── (store)/
│   │   │   error.tsx
│   │   │   layout.tsx
│   │   │   loading.tsx
│   │   ├── cart/
│   │   │       loading.tsx
│   │   │       page.tsx
│   │   ├── categories/
│   │   │   │   loading.tsx
│   │   │   │   page.tsx
│   │   │   └── [slug]/
│   │   │           loading.tsx
│   │   │           page.tsx
│   │   └── products/
│   │       │   error.tsx
│   │       │   loading.tsx
│   │       │   page.tsx
│   │       └── [slug]/
│   │               error.tsx
│   │               loading.tsx
│   │               page.tsx
│   │
│   └── api/
│       ├── auth/
│       │       route.ts
│       └── webhooks/
│               route.ts
│
├── components/
│   ├── common/
│   │       ConfirmDialog.tsx
│   │       EmptyState.tsx
│   │       ErrorMessage.tsx
│   │       ImageWithFallback.tsx
│   │       InfiniteScroll.tsx
│   │       Loader.tsx
│   │       PageSkeleton.tsx
│   │       Pagination.tsx
│   │       StatusBadge.tsx
│   ├── layout/
│   │       AnnouncementBar.tsx
│   │       CartIcon.tsx
│   │       Footer.tsx
│   │       MobileNav.tsx
│   │       Navbar.tsx
│   │       NavLinks.tsx
│   │       SearchBar.tsx
│   │       UserMenu.tsx
│   └── providers/
│           AppProviders.tsx
│           AuthProvider.tsx
│           StoreProvider.tsx
│           ThemeProvider.tsx
│           ToastProvider.tsx
│
├── config/
│       fonts.ts
│       site.ts
│
├── constants/
│       api-endpoints.ts
│       cache-times.ts
│       product-status.ts
│       routes.ts
│       seo.ts
│
├── features/
│   ├── auth/
│   │   │   api.ts
│   │   │   types.ts
│   │   ├── components/
│   │   │       LoginForm.tsx
│   │   │       OtpStep.tsx
│   │   │       PhoneStep.tsx
│   │   ├── hooks/
│   │   │       useLogin.ts
│   │   │       useLogout.ts
│   │   │       useSendOtp.ts
│   │   │       useVerifyOtp.ts
│   │   └── schema/
│   │           login.schema.ts
│   │           otp.schema.ts
│   │           phone.schema.ts
│   │
│   ├── cart/
│   │   │   api.ts
│   │   │   types.ts
│   │   ├── components/
│   │   │       CartDrawer.tsx
│   │   │       CartEmpty.tsx
│   │   │       CartItem.tsx
│   │   │       CartSummary.tsx
│   │   └── hooks/
│   │           useCart.ts
│   │           useCartSync.ts
│   │
│   ├── categories/
│   │   │   api.ts
│   │   │   types.ts
│   │   ├── components/
│   │   │       CategoryCard.tsx
│   │   │       CategoryGrid.tsx
│   │   └── hooks/
│   │           useCategories.ts
│   │
│   ├── checkout/
│   │   │   api.ts
│   │   │   types.ts
│   │   ├── components/
│   │   │       AddressForm.tsx
│   │   │       CheckoutSteps.tsx
│   │   │       OrderSummary.tsx
│   │   │       PaymentForm.tsx
│   │   ├── hooks/
│   │   │       useAddress.ts
│   │   │       useCheckout.ts
│   │   └── schema/
│   │           checkout.schema.ts
│   │
│   ├── orders/
│   │   │   api.ts
│   │   │   types.ts
│   │   ├── components/
│   │   │       OrderCard.tsx
│   │   │       OrderDetails.tsx
│   │   │       OrderJsonLd.tsx
│   │   │       OrderTable.tsx
│   │   │       OrderTracking.tsx
│   │   └── hooks/
│   │           useOrder.ts
│   │           useOrders.ts
│   │
│   ├── products/
│   │   │   api.ts
│   │   │   types.ts
│   │   ├── components/
│   │   │       ProductBreadcrumb.tsx
│   │   │       ProductCard.tsx
│   │   │       ProductDetails.tsx
│   │   │       ProductFilter.tsx
│   │   │       ProductGrid.skeleton.tsx
│   │   │       ProductGrid.tsx
│   │   │       ProductImages.tsx
│   │   │       ProductJsonLd.tsx
│   │   │       ProductSort.tsx
│   │   │       RelatedProducts.tsx
│   │   ├── hooks/
│   │   │       useProduct.ts
│   │   │       useProductActions.ts
│   │   │       useProductFilter.ts
│   │   │       useProducts.ts
│   │   └── schema/
│   │           product.schema.ts
│   │
│   ├── profile/
│   │   │   api.ts
│   │   │   types.ts
│   │   ├── components/
│   │   │       AvatarUpload.tsx
│   │   │       ProfileForm.tsx
│   │   ├── hooks/
│   │   │       useProfile.ts
│   │   └── schema/
│   │           profile.schema.ts
│   │
│   ├── reviews/
│   │   │   api.ts
│   │   │   types.ts
│   │   ├── components/
│   │   │       RatingStars.tsx
│   │   │       ReviewCard.tsx
│   │   │       ReviewForm.tsx
│   │   │       ReviewJsonLd.tsx
│   │   │       ReviewList.tsx
│   │   ├── hooks/
│   │   │       useReviewActions.ts
│   │   │       useReviews.ts
│   │   └── schema/
│   │           review.schema.ts
│   │
│   └── wishlist/
│       │   api.ts
│       │   types.ts
│       ├── components/
│       │       WishlistButton.tsx
│       │       WishlistGrid.tsx
│       └── hooks/
│               useWishlist.ts
│
├── hooks/
│       useDebounce.ts
│       useIntersectionObserver.ts
│       useLocalStorage.ts
│       useMediaQuery.ts
│
├── lib/
│   ├── api/
│   │       axiosInstance.ts
│   │       interceptors.ts
│   ├── seo/
│   │       jsonld.ts
│   │       metadata.ts
│   │       opengraph.ts
│   └── utils/
│           cn.ts
│           currency.ts
│           formatters.ts
│           seo-helpers.ts
│           transformResponse.ts
│
├── store/
│   │   baseApi.ts
│   │   hooks.ts
│   │   index.ts
│   └── slices/
│           authSlice.ts
│           cartSlice.ts
│           wishlistSlice.ts
│
└── types/
        api.types.ts
        cart.types.ts
        common.types.ts
        order.types.ts
        product.types.ts
        seo.types.ts
        user.types.ts
```

---

## 📦 المكتبات المستخدمة

### Production Dependencies
```bash
npm install @reduxjs/toolkit react-redux redux-persist axios react-hook-form @hookform/resolvers zod jose lucide-react sonner next-themes date-fns clsx tailwind-merge class-variance-authority
```

| المكتبة | الاستخدام |
|---------|-----------|
| `@reduxjs/toolkit` + `react-redux` | Global state management |
| `redux-persist` | حفظ الـ state (cart, auth, wishlist) في localStorage |
| `axios` | HTTP requests |
| `react-hook-form` + `@hookform/resolvers` | إدارة الـ forms |
| `zod` | Validation schemas |
| `jose` | JWT handling في الـ middleware |
| `lucide-react` | Icons |
| `sonner` | Toast notifications |
| `next-themes` | Dark/Light mode |
| `date-fns` | تنسيق التواريخ |
| `clsx` + `tailwind-merge` + `class-variance-authority` | إدارة الـ CSS classes |

### Dev Dependencies
```bash
npm install -D eslint-plugin-jsx-a11y prettier prettier-plugin-tailwindcss @next/bundle-analyzer
```

| المكتبة | الاستخدام |
|---------|-----------|
| `eslint-plugin-jsx-a11y` | Accessibility linting |
| `prettier` + `prettier-plugin-tailwindcss` | Code formatting |
| `@next/bundle-analyzer` | تحليل حجم الـ bundle |

---

## 🎯 الأولويات التقنية

1. **SEO 100%** — Lighthouse score
2. **Performance 100%** — Lighthouse score
3. **Accessibility 100%** — عن طريق `jsx-a11y`
4. **Best Practices 100%** — Lighthouse score

### أدوات SEO المستخدمة
- `sitemap.ts` — Dynamic sitemap
- `robots.ts` — Robots file
- `manifest.ts` — PWA manifest
- `opengraph-image.tsx` — OG images
- `ProductJsonLd.tsx` — Structured data للمنتجات
- `ReviewJsonLd.tsx` — Structured data للـ reviews
- `OrderJsonLd.tsx` — Structured data للـ orders
- `lib/seo/metadata.ts` — generateMetadata helper
- `lib/seo/jsonld.ts` — JSON-LD builders
- `lib/seo/opengraph.ts` — OG tags builder

---

## 🔌 Backend API — Endpoints

**Base URL:** `{{base_url}}`  
**Authentication:** Bearer Token (JWT)  
**Backend Framework:** Django  

> ⚠️ كل request في الـ Stores لازم يبعت `website` field عشان الـ Backend يعرف الـ request جاي من أنهي store.

```ts
// config/site.ts — مثال
export const siteConfig = {
  name: "Hatab",        // أو "Eldar"
  websiteKey: "hatab",  // بيتبعت في كل API call تلقائياً
}
```

---

### 🔐 OTP Authentication

> المشروعان 1 و 2 (Stores) بيستخدموا OTP login

#### `POST /accounts/send-otp`
بيبعت OTP على رقم الموبايل.

**Request Body:**
```json
{
  "website": "hatab",
  "phone": "01012345678"
}
```

**Responses:**
| Status | Body |
|--------|------|
| `200 OK` | `{ "message": "OTP sent" }` |
| `400` | `{ "error": "Phone is required" }` |
| `400` | `{ "error": "OTP already sent, try after 2 minutes" }` |

**ملاحظات:**
- في حالة OTP موجود ومش expired → بيرفض الـ request (anti-spam)
- الـ OTP بينتهي بعد **2 دقيقة**

---

#### `POST /accounts/verify-otp`
بيتحقق من الـ OTP وبيرجع JWT tokens.

**Request Body:**
```json
{
  "website": "hatab",
  "phone": "01012345678",
  "code": "123456"
}
```

**Success Response `200 OK`:**
```json
{
  "access": "<JWT access token>",
  "refresh": "<JWT refresh token>",
  "user_id": 42
}
```

**Error Responses `400`:**
| Condition | Response |
|-----------|----------|
| Missing fields | `{ "error": "Phone and code are required" }` |
| OTP already used | `{ "error": "OTP already used" }` |
| OTP expired | `{ "error": "OTP expired or not found" }` |
| Wrong code | `{ "error": "Invalid OTP" }` |

**Behavior:**
- بيعمل Create or Retrieve للـ user
- بيعمل `CustomerProfile` للـ customers
- بيعمل `EmployeeProfile` للـ staff
- بيعمل `is_verified = true`

---

#### `POST /accounts/refresh-token`
بيجدد الـ access token.

**Request Body:**
```json
{
  "refresh": "<refresh token>"
}
```

---

### 👤 Customer Endpoints

> بيستخدموا في المشروعين 1 و 2 (Stores)

#### `GET /accounts/me-customer`
بيجيب بيانات الـ customer المسجل دخوله.

**Authentication:** Bearer Token مطلوب

**Success Response `200 OK`:**
```json
{
  "phone": "01012345678",
  "name": "Ahmed Mohamed",
  "email": "ahmed@example.com",
  "city": "Cairo",
  "points": 150,
  "referral_code": "AHMED123"
}
```

**Error `404`:**
```json
{ "error": "Profile not found" }
```

---

#### `POST /accounts/add-referral`
بيضيف referral لـ customer جديد.

**Authentication:** Bearer Token مطلوب

**Request Body:**
```json
{
  "website": "hatab",
  "phone": "01098765432"
}
```

**Validation Rules:**
- `phone` مطلوب
- مينفعش تعمل referral لنفسك
- لازم يكون 11 رقم
- الرقم مينفعش يكون موجود في الـ system

---

#### `GET /accounts/customer-referral-stats`
بيجيب قائمة العملاء مرتبين بعدد الـ referrals.

**Authentication:** Bearer Token مطلوب  
**Access:** Superusers و Sales employees فقط

**Success Response `200 OK`:**
```json
{
  "data": [
    {
      "id": 12,
      "phone": "01012345678",
      "name": "Jane Smith",
      "referrals_count": 10
    }
  ]
}
```

**Error `403`:**
```json
{ "error": "Only admin and sales employees can access this view" }
```

---

### 🎫 Tickets & Messages

> بيستخدموا في المشروعين 1 و 2 (Stores)  
> دعم عملاء — Customer Support System

- إنشاء تذاكر دعم
- إرسال واستقبال رسائل على التذاكر
- Role-based: Customer / Employee / Admin

---

### 💰 Wallet & Dashboard

> **مشروع الـ Dashboard فقط** — مش موجود في الـ Stores

- Customer points tracking
- Leaderboard
- Admin/Employee dashboards
- Full statistics

---

## 👥 User Roles

| Role | الصلاحيات |
|------|-----------|
| **Customer** | إنشاء تذاكر، إرسال رسائل، مشاهدة بياناته، referrals |
| **Employee (Support)** | إدارة التذاكر المحولة إليه، dashboard خاص بيه |
| **Admin / Superuser** | كامل الصلاحيات على كل البيانات والإحصائيات |

---

## 🏪 الـ Store Features

كل store (Hatab و Eldar) فيه:

- ✅ صفحة رئيسية (Home)
- ✅ قائمة منتجات مع Filter و Sort
- ✅ صفحة منتج تفصيلية
- ✅ Categories
- ✅ سلة تسوق (Cart) مع Drawer
- ✅ Wishlist
- ✅ Checkout مع Address و Payment
- ✅ Orders وتتبع الطلبات
- ✅ Profile وإعدادات
- ✅ Reviews وتقييمات
- ✅ OTP Login (بدون password)
- ✅ Referral system
- ✅ Dark/Light mode

---

## 🔄 Auth Flow

```
1. User يدخل رقم الموبايل
   ↓
2. POST /accounts/send-otp  { website, phone }
   ↓
3. User يدخل الـ OTP
   ↓
4. POST /accounts/verify-otp  { website, phone, code }
   ↓
5. Response: { access, refresh, user_id }
   ↓
6. حفظ الـ tokens في Redux (authSlice) + redux-persist
   ↓
7. middleware.ts بيحمي الـ routes المحتاجة login
```

---

## 🗂️ State Management

### Redux Slices

| Slice | المحتوى |
|-------|---------|
| `authSlice` | user data, tokens, isAuthenticated |
| `cartSlice` | cart items, quantities, totals |
| `wishlistSlice` | wishlist items |

### Redux Persist
- `authSlice` → محفوظ في localStorage
- `cartSlice` → محفوظ في localStorage
- `wishlistSlice` → محفوظ في localStorage

### RTK Query (baseApi)
- كل الـ API calls بتمشي عن طريق RTK Query
- Caching تلقائي
- `cache-times.ts` بيحدد وقت الـ cache لكل endpoint

---

## 🌐 SEO Strategy

### Static Pages
- `generateMetadata()` في كل `page.tsx`
- Open Graph tags
- Twitter Cards

### Dynamic Pages (Products/Categories)
- `generateMetadata({ params })` — metadata ديناميكي من الـ API
- `generateStaticParams()` — Static Generation للمنتجات
- JSON-LD Structured Data في كل صفحة منتج

### Sitemap
- `sitemap.ts` — ديناميكي بيجيب كل المنتجات والـ categories من الـ API

### Performance
- `next/image` في كل الصور
- `ImageWithFallback.tsx` للـ error handling
- Skeleton loading في كل component
- Lazy loading للـ components الكبيرة
- Bundle analyzer لمراقبة الحجم

---

## ⚙️ Config Files

### `config/site.ts`
```ts
export const siteConfig = {
  name: "Hatab",           // اسم الـ brand
  websiteKey: "hatab",     // بيتبعت في كل API call
  url: "https://hatab.com",
  description: "...",
  ogImage: "...",
}
```

### `config/fonts.ts`
- تعريف الـ fonts المستخدمة في المشروع

### `constants/api-endpoints.ts`
- كل الـ API endpoints في مكان واحد

### `constants/routes.ts`
- كل الـ internal routes في مكان واحد

### `constants/cache-times.ts`
- أوقات الـ cache لكل نوع من البيانات

---

## 🔒 Middleware

`middleware.ts` بيحمي الـ routes دي:
- `/checkout` — محتاج login
- `/orders` — محتاج login
- `/profile` — محتاج login
- `/wishlist` — محتاج login

بيستخدم `jose` لـ verify الـ JWT token.

---

## 📝 ملاحظات مهمة للـ Codex

1. **المشروعين Stores متطابقين في الـ Structure** — الفرق في `config/site.ts` و الـ design فقط
2. **`websiteKey`** لازم يتبعت في كل API call — اعمله default في `axiosInstance.ts`
3. **OTP flow** — مفيش password، الـ login كله عن طريق رقم موبايل + OTP
4. **RTK Query** للـ server state، **Redux Slices** للـ client state
5. **كل feature** عندها `api.ts` + `types.ts` + `components/` + `hooks/` + `schema/`
6. **Skeleton files** لازم يكون موجود جنب كل component بيعمل fetch
7. **JsonLd components** مهمة للـ SEO — موجودة في products, reviews, orders
8. **`AppProviders.tsx`** بيلف كل الـ providers عشان `layout.tsx` يكون نضيف
9. الـ **`(store)`، `(auth)`، `(account)`** هي Route Groups — مش بتأثر على الـ URL
10. الـ **Dashboard** مشروع تالت منفصل خالص بيستخدم Wallet و Dashboard endpoints فقط
