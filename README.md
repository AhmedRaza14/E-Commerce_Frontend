# 🛒 React eCommerce Application (Node.js + Express Backend & Firebase Firestore)

A modern, full-stack eCommerce web application featuring a React frontend powered by Vite & Tailwind CSS, connected to a Node.js + Express backend server using **Firebase Firestore** (`firebase-admin` SDK) for cloud database product storage.

---

## ✨ Features

### Core App Experience
* **Modern eCommerce UI**: Clean, responsive, pixel-perfect user interface built with Tailwind CSS.
* **Responsive Navigation**: Header navbar with category selection, search bar, cart item counter badge, wishlist badge, and auth buttons.
* **Hero Banner & Sections**: Engaging hero banner with category navigation, deals overview, and promotional banners.
* **Product Catalog & Search**: Interactive product listing with live search and filtering.
* **Product Details View**: Comprehensive product detail view with image preview, stock status, ratings, full description, and quantity selector.
* **Shopping Cart**: Dynamic shopping cart with real-time price calculations and quantity adjustments.
* **Wishlist**: Persistent wishlist with toggle behavior, dedicated page, and one-click move-to-cart.
* **Login & Signup**: User authentication UI forms with client-side validation.
* **Checkout Page**: Checkout flow featuring shipping address entry, payment selection, and sticky order summary.

### Week 2 Enhancements
* **Product Search & Multi-Criteria Filtering**: Filter products by Category, Brand, Price Range, and Star Rating.
* **Deals & Offers Section**: Featured promotional items with discount badges and sale prices.
* **Block Categories**: Home & Outdoor and Consumer Electronics product showcase groups.
* **Regional Suppliers & Services**: Highlighted supplier section with country flags (`react-country-flag`, `react-world-flags`) and service feature cards.
* **Newsletter Subscription**: Email subscription section with interactive UI.
* **Mobile-Friendly Layout**: Mobile menu navbar and drawer (`Drawer.mobile.jsx`) for small screens.
* **Client-Side Routing**: Configured using React Router DOM (`HashRouter`).

### Week 3 Enhancements
* **Global Cart Context**: Cart state managed using React Context API (`CartContext.jsx`).
* **Functional Add to Cart**: Active Add to Cart buttons on Product Listing and Product Detail pages.
* **Duplicate Handling**: Adding an existing item increases its quantity instead of creating duplicates.
* **Quantity Controls**: Increment (+) and decrement (-) buttons for each cart item.
* **Item Management**: Remove individual items or click "Clear Cart" to clear all items.
* **Dynamic Running Totals**: Auto-updating calculation of Subtotal, Discounts, and Total Price.
* **Empty Cart State**: Friendly empty cart screen with direct "Shop Now" navigation links.
* **Navbar Cart Badge**: Real-time item count badge visible on the header across all pages.
* **Asset Helper Utility**: Dynamic path mapping helper `img()` in `src/utils/helpers.js` targeting local images in `public/images/`.

### Week 4 Enhancements
* **Authentication Context**: Auth state managed using React Context API (`AuthContext.jsx`).
* **Login Page**: Email/password form with input validation and show/hide password toggle.
* **Signup Page**: Registration form with confirm password validation.
* **Checkout Page Layout**: 2-column layout with shipping form and sticky order summary breakdown.
* **Toast Notifications**: Reusable toast alerts (`ToastNotification.jsx`) providing feedback for user actions.

### Week 5 Enhancements (Backend & Firebase Firestore)
* **Node.js + Express Backend**: REST API server running on port `5000` with CORS and Dotenv support.
* **Firebase Cloud Firestore**: Integrated via official `firebase-admin` SDK (`backend/config/firebase.js`).
* **Flexible Credentials**: Supports loading from `backend/serviceAccountKey.json` or `backend/.env`.
* **Automatic Fallback Engine**: Serves sample products if Firebase credentials are absent, ensuring offline availability.
* **Database Auto-Seeding**: Automatically seeds Firestore collection on empty database requests, or manually via `npm run seed` / `POST /api/seed`

### Week 6 Enhancements (User Authentication, Order Management & Vercel Deployment)
* **User Authentication (JWT & Bcrypt)**:
  * User Registration (`POST /api/auth/register`): Hashes user passwords with `bcryptjs` and saves account data to Firebase Cloud Firestore `users` table.
  * User Login (`POST /api/auth/login`): Verifies hashed passwords and returns a signed JSON Web Token (JWT).
  * Session Persistence: Manages JWT token and user profile in browser `localStorage`.
  * **2-Second Success Popup Toast** (`AuthSuccessToast.jsx`): Displays an animated top-centered green success toast banner for 2 seconds upon successful login or registration before redirecting.
* **Route & Action Protection**:
  * Protected Routes (`ProtectedRoute.jsx`): Restricts access to `/cart` and `/checkout` pages to authenticated users only.
  * **Interactive Login Popup Modal** (`AuthRequiredModal.jsx`): Unauthenticated visitors attempting to add products to cart are prompted with a popup modal before navigating to login.
* **Order & User Database Management**:
  * Order Model (`Order.js`): Standardized order structure (`user`, `products`, `totalPrice`, `shippingDetails`, `status`, `createdAt`).
  * Place Order API (`POST /api/orders`): Saves customer orders directly to Firebase Firestore on checkout.
  * Users API (`GET /api/users`): Database endpoint to inspect registered accounts with hashed passwords.
* **Vercel Serverless Backend & Cloud Deployment Ready**:
  * Serverless Express Config (`backend/api/index.js` & `backend/vercel.json`): Configured for 100% free Vercel deployment without requiring any credit card.
  * Environment Config (`src/config/api.js`): Dynamic API base URL using `VITE_API_URL`.

### Week 7 Enhancements (Advanced Frontend Features)
* **Custom React Hooks** (`src/shared/hooks/`):
  * `useLocalStorage(key, initialValue)` — Syncs any state to `localStorage` automatically. Used by wishlist for persistence across page refreshes.
  * `useDebounce(value, delay)` — Delays state updates until the user stops changing a value. Applied to the product search bar (400ms delay) to prevent expensive filter recalculation on every keystroke.
  * `useFetch(url)` — Generic data fetching hook that manages `loading`, `error`, `data`, and `refetch` states. Replaces manual fetch boilerplate in the Product Listing Page.
* **Full Wishlist System**:
  * `WishlistContext.jsx` — Global wishlist state using `useLocalStorage` for persistence.
  * Heart toggle button on every Product Card and Product Detail page.
  * Dedicated `/wishlist` page with product grid, empty state, remove button, and one-click **Move to Cart**.
  * Wishlist item count badge displayed in both desktop Navbar and Mobile Navbar.
  * Wishlist data persists across page refreshes via `localStorage`.
* **Performance Optimizations**:
  * `React.memo()` on `ProductCard` — Prevents unnecessary re-renders when parent state changes but product props haven't changed.
  * `useMemo()` on the filtered/searched product list — Only recalculates when `debouncedSearch`, `products`, `filters`, or `sortBy` change.
  * `useCallback()` on all handler functions (`addToCart`, `toggleWishlist`, `handleGoCompare`, etc.) — Stable function references prevent child re-render cascades.
  * `React.lazy()` + `Suspense` — All page-level components are lazily loaded (only downloaded when the user navigates to that route). Spinner fallback shown during load.
  * `loading="lazy"` attribute on all product images — Browser only loads images when they scroll into the viewport.
* **Error Boundaries** (`src/shared/components/ErrorBoundary.jsx`):
  * Class-based `ErrorBoundary` component using `getDerivedStateFromError` + `componentDidCatch`.
  * Wraps all major pages: Home, Products, Product Detail, Cart, Checkout, Wishlist, Compare.
  * Displays a friendly fallback UI with "Try Again" and "Go to Homepage" buttons instead of a blank white screen.
  * Logs full error + component stack to the console for debugging.
* **Feature-Based Folder Architecture**:
  * Codebase restructured into `features/` (cart, wishlist, products) and `shared/` (components, hooks).
  * Zero broken imports — old `context/CartContext.jsx` and `components/StarRating.jsx` re-export from new locations for backward compatibility.
* **Product Comparison Feature** (Bonus):
  * `CompareContext.jsx` — Manages up to 3 products selected for side-by-side comparison.
  * Comparison checkbox on every Product Card (grid & list view).
  * **Floating comparison bar** appears at the bottom of the screen when 2+ products are selected.
  * `/compare` page shows products side-by-side with visual winner highlights:
    * 🟢 Green cell = winner in that category (best price / top rating / most stock)
    * 🔴 Red cell = not the best
    * 🏆 Trophy badge labels: "Best Price", "Top Rated", "Best Stock"
    * Price difference shown ("+$X.XX more" vs cheapest)
    * Visual rating fill bar (green/yellow/red based on score)
  * Comparison selection cleared when user clicks "Back to Products" or "Clear All".

> **⚠️ Backend Note:** No backend code was modified in Week 7. All changes are purely frontend (`src/` folder only).

---

## 📄 Pages

| Page | Route | Access | Description |
| :--- | :--- | :--- | :--- |
| **Home** | `/` | Public | Hero banner, featured products, category blocks, deals section, regional suppliers, newsletter |
| **Product Listing** | `/products` | Public | Catalog view with debounced search, category/price/brand filters, grid/list toggles, compare checkboxes |
| **Product Details** | `/products/:id` | Public | Detailed product overview, image preview, stock status, ratings, description, quantity selector, wishlist toggle |
| **Shopping Cart** | `/cart` | 🔒 Protected | Item list, quantity adjustments, item removal, discount code input, order subtotal |
| **Login** | `/login` | Public | User sign-in interface with JWT authentication & 2s success toast popup |
| **Signup** | `/signup` | Public | Account registration form with password hashing & 2s success toast popup |
| **Checkout** | `/checkout` | 🔒 Protected | Shipping info form, order review, payment method selection, database order creation |
| **Wishlist** | `/wishlist` | Public | Saved products grid with remove & move-to-cart actions, persistent across refreshes |
| **Compare** | `/compare` | Public | Side-by-side product comparison table with visual winner highlights for price & rating |

---

## 🛠️ Tech Stack

* **Frontend**: React 18, Vite, Tailwind CSS, React Router DOM (`HashRouter`), Lucide React, React Country Flag, React World Flags
* **State Management**: React Context API (`CartContext`, `AuthContext`, `WishlistContext`, `CompareContext`)
* **Custom Hooks**: `useLocalStorage`, `useDebounce`, `useFetch`
* **Performance**: `React.memo`, `useMemo`, `useCallback`, `React.lazy`, `Suspense`, image lazy loading
* **Error Handling**: Class-based `ErrorBoundary` component
* **Backend**: Node.js, Express.js, Serverless Vercel Functions (`@vercel/node`), CORS, Dotenv, JWT (`jsonwebtoken`), Password Hashing (`bcryptjs`)
* **Database**: Firebase Cloud Firestore (`firebase-admin` SDK) with fallback in-memory collection
* **Image Assets**: Local public assets (`public/images/`) with fallback placeholder handling

---

## 🔑 Environment Variables

To configure backend database & JWT security, create a `.env` file in the `backend/` directory (`backend/.env`):

```env
# Server Configuration
PORT=5000
JWT_SECRET=your_super_secret_jwt_key_here

# Option 1: Place serviceAccountKey.json directly inside /backend folder (Recommended)
# Option 2: Set Firebase environment variables below:
FIREBASE_PROJECT_ID=your-firebase-project-id
FIREBASE_CLIENT_EMAIL=your-firebase-client-email@your-project.iam.gserviceaccount.com
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
```

To configure frontend live backend connectivity, create `.env` in the root directory:

```env
VITE_API_URL=https://your-deployed-backend-url/api
```

---

## 📡 REST API Reference

The backend Express server runs on **`http://localhost:5000`** (or your live deployed backend URL).

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/` | Public | Health check endpoint returning server status |
| `GET` | `/api/products` | Public | Fetch all products from Firestore (or sample products fallback) |
| `GET` | `/api/products/:id` | Public | Fetch single product details by product ID |
| `POST` | `/api/seed` | Public | Trigger manual batch seeding of Firestore products collection |
| `POST` | `/api/auth/register` | Public | Register a new user account (hashes password, returns JWT token) |
| `POST` | `/api/auth/login` | Public | Authenticate user credentials and return signed JWT token |
| `POST` | `/api/orders` | Public/JWT | Save a customer order to database and return generated Order ID |
| `GET` | `/api/orders` | Public | Fetch customer orders list from database |
| `GET` | `/api/users` | Public | Fetch registered users list from database with hashed passwords |

---

## 📁 Project Structure

```
ecommerce-frontend-main/
├── backend/                          # Express Server & Firebase Setup (unchanged in Week 7)
│   ├── api/
│   │   └── index.js                  # Vercel serverless function entrypoint
│   ├── config/
│   │   └── firebase.js               # Firebase Admin SDK initialization & credential check
│   ├── models/
│   │   ├── Product.js                # Product Schema definition
│   │   ├── User.js                   # User Schema definition & validation
│   │   └── Order.js                  # Order Schema definition & ID generator
│   ├── .env.example                  # Template for environment configuration
│   ├── package.json                  # Express backend dependencies & scripts
│   ├── seed.js                       # Firestore database seed script (npm run seed)
│   ├── server.js                     # Main Express application & REST API routes
│   └── vercel.json                   # Vercel backend routing & serverless build config
│
├── public/                           # Public Assets
│   └── images/                       # Product catalog image files
│
├── src/                              # React Application Source
│   │
│   ├── features/                     # ⭐ NEW (Week 7) — Feature-based architecture
│   │   ├── cart/
│   │   │   ├── CartContext.jsx       # Cart state & protected add-to-cart (moved from context/)
│   │   │   ├── CartItem.jsx          # Cart item row component (moved from components/)
│   │   │   └── CartSummary.jsx       # Cart total & checkout breakdown (moved from components/)
│   │   ├── wishlist/
│   │   │   ├── WishlistContext.jsx   # ⭐ NEW — Global wishlist with useLocalStorage persistence
│   │   │   └── WishlistPage.jsx      # ⭐ NEW — /wishlist route page
│   │   └── products/
│   │       ├── ProductCard.jsx       # Product card with React.memo, compare checkbox (moved)
│   │       ├── ProductListingPage.jsx # Product catalog with useFetch, useDebounce (moved)
│   │       ├── ProductDetailPage.jsx  # Product detail with wishlist integration (moved)
│   │       ├── CompareContext.jsx    # ⭐ NEW — Compare up to 3 products
│   │       └── ComparePage.jsx       # ⭐ NEW — /compare route with winner highlights
│   │
│   ├── shared/                       # ⭐ NEW (Week 7) — Shared utilities
│   │   ├── components/
│   │   │   ├── ErrorBoundary.jsx     # ⭐ NEW — Class-based error boundary
│   │   │   ├── Spinner.jsx           # ⭐ NEW — Suspense loading fallback
│   │   │   ├── StarRating.jsx        # Star rating (moved from components/)
│   │   │   └── ToastNotification.jsx # Toast alert (moved from components/)
│   │   └── hooks/
│   │       ├── useLocalStorage.js    # ⭐ NEW — Sync state to localStorage
│   │       ├── useDebounce.js        # ⭐ NEW — Debounce a value by delay ms
│   │       └── useFetch.js           # ⭐ NEW — Generic data fetching hook
│   │
│   ├── components/                   # Remaining layout & UI components
│   │   ├── AuthRequiredModal.jsx     # Interactive modal prompting login on restricted actions
│   │   ├── AuthSuccessToast.jsx      # 2-second success toast notification popup
│   │   ├── Navbar.jsx                # ⭐ UPDATED — Wishlist badge added
│   │   ├── MobileNavbar.jsx          # ⭐ UPDATED — Wishlist badge added
│   │   ├── Drawer.mobile.jsx         # Mobile slide-out drawer
│   │   ├── FilterSidebar.jsx         # Category, Brand, Price, and Rating sidebar filters
│   │   ├── StarRating.jsx            # Re-exports from shared/components/StarRating.jsx
│   │   ├── ProtectedRoute.jsx        # Guard component for restricted routes (/cart, /checkout)
│   │   ├── Footer.jsx                # Application footer
│   │   ├── Newsletter.jsx            # Email newsletter subscription box
│   │   ├── SalesSection.jsx          # Promotional sales section
│   │   ├── BlockItemsGroup.jsx       # Home & Outdoor section component
│   │   └── BlockItemsGroup2.jsx      # Consumer Electronics section component
│   │
│   ├── context/                      # React Context (legacy location — re-exports new locations)
│   │   ├── CartContext.jsx           # Re-exports from features/cart/CartContext.jsx
│   │   └── AuthContext.jsx           # ⭐ UPDATED — added 'wishlist' to localStorage allowedKeys
│   │
│   ├── pages/                        # Page Components
│   │   ├── HomePage.jsx              # Main landing page
│   │   ├── CartPage.jsx              # ⭐ UPDATED — imports from features/cart/
│   │   ├── LoginPage.jsx             # User sign-in page
│   │   ├── SignupPage.jsx            # User registration page
│   │   └── CheckoutPage.jsx          # Order checkout page
│   │
│   ├── config/
│   │   └── api.js                    # Centralized API base URL resolver (VITE_API_URL)
│   │
│   ├── data/
│   │   ├── products.js               # Static product data & sidebar categories
│   │   └── cartData.js               # Static saved-for-later data
│   │
│   ├── utils/
│   │   └── helpers.js                # Helper functions (img(), formatPrice(), etc.)
│   │
│   ├── App.jsx                       # ⭐ UPDATED — React.lazy, Suspense, ErrorBoundary, new routes
│   ├── main.jsx                      # ⭐ UPDATED — WishlistProvider & CompareProvider added
│   └── index.css                     # Global Tailwind CSS styles
│
├── .gitignore                        # Git ignore rules (protects .env and serviceAccountKey.json)
├── README.md                         # Project documentation
├── package.json                      # Frontend dependencies & build scripts
├── tailwind.config.js                # Tailwind CSS configuration
└── vite.config.js                    # Vite bundler configuration
```

---

## ⚙️ Local Installation & Running Instructions

### 1. Setup Backend

```bash
# Navigate to backend directory
cd backend

# Install backend dependencies
npm install

# Start Express server locally
npm start
```
The backend server runs locally on `http://localhost:5000`.

### 2. Setup Frontend

```bash
# Open a second terminal in the root project directory
npm install

# Start Vite development server
npm run dev
```
The frontend application will open locally on `http://localhost:5173`.

---

## 🚀 Live Cloud Deployment Guide (100% Free - NO Credit Card Required)

### 1. Deploy Backend API to Vercel
1. Push your repository code to GitHub.
2. Log into [Vercel.com](https://vercel.com) using your GitHub account.
3. Click **Add New...** → **Project**.
4. Import your `ecommerce-frontend-main` GitHub repository.
5. Click **Edit** next to **Root Directory** and select/type: `backend`.
6. Under **Environment Variables**, add:
   - `JWT_SECRET` = `your_chosen_secret_key`
   - `FIREBASE_PROJECT_ID` = `your-firebase-project-id`
   - `FIREBASE_CLIENT_EMAIL` = `your-firebase-client-email`
   - `FIREBASE_PRIVATE_KEY` = `"-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"`
7. Click **Deploy**. Vercel will generate your live backend API URL (e.g. `https://ecommerce-backend-api.vercel.app`).

### 2. Deploy Frontend App to Vercel
1. On Vercel Dashboard, click **Add New...** → **Project**.
2. Select your `ecommerce-frontend-main` repository again.
3. Leave **Root Directory** as `./` (Default).
4. Under **Environment Variables**, add:
   - `VITE_API_URL` = `https://ecommerce-backend-api.vercel.app/api` *(Your Vercel backend URL + `/api`)*
5. Click **Deploy**.

---

## 📹 Video Demo & Submission Checklist

### Week 7 Deliverables
- [x] `useLocalStorage` custom hook — syncs state to localStorage automatically.
- [x] `useDebounce` custom hook — debounces product search bar (400ms delay).
- [x] `useFetch` custom hook — handles loading, error, data, refetch for any API call.
- [x] Wishlist page (`/wishlist`) with persistent state, toggle behavior, and move-to-cart.
- [x] Wishlist item count badge in Navbar (desktop & mobile).
- [x] `React.memo()` applied to `ProductCard` with comment explaining why.
- [x] `useMemo()` applied to filtered product list with comment explaining why.
- [x] `useCallback()` applied to all handler functions with comment explaining why.
- [x] `React.lazy()` + `Suspense` implemented for all 9 pages with Spinner fallback.
- [x] `loading="lazy"` on all product images for viewport-based loading.
- [x] `ErrorBoundary` class component wrapping all major pages.
- [x] Feature-based folder structure (`features/`, `shared/`) with zero broken imports.
- [x] Product Comparison feature (Bonus) — floating bar + `/compare` page with winner highlights.
- [ ] Commit all code to GitHub with descriptive commit message.
- [ ] Record a 3–5 minute screen recording demonstrating all Week 7 features.

### Previous Weeks
- [x] Full-stack application connected with JWT auth & orders.
- [x] User registration & login with password hashing (`bcryptjs`).
- [x] 2-Second success popup toast before navigating to home page.
- [x] Route protection for Cart and Checkout.
- [x] Orders saved to backend database on Place Order.
- [x] Live deployed frontend URL (Vercel).
- [x] Live deployed backend URL (Vercel Serverless).

---

## 📄 License

This project was developed for educational and learning purposes.

⭐ If you found this repository helpful, consider giving it a star on GitHub!