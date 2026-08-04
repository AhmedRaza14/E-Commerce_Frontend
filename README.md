# 🛒 React eCommerce Application (Node.js + Express Backend & Firebase Firestore)

A modern, full-stack eCommerce web application featuring a React frontend powered by Vite & Tailwind CSS, connected to a Node.js + Express backend server using **Firebase Firestore** (`firebase-admin` SDK) for cloud database product storage.

---

## ✨ Features

### Core App Experience
* **Modern eCommerce UI**: Clean, responsive, pixel-perfect user interface built with Tailwind CSS.
* **Responsive Navigation**: Header navbar with category selection, search bar, cart item counter badge, and auth buttons.
* **Hero Banner & Sections**: Engaging hero banner with category navigation, deals overview, and promotional banners.
* **Product Catalog & Search**: Interactive product listing with live search and filtering.
* **Product Details View**: Comprehensive product detail view with image preview, stock status, ratings, full description, and quantity selector.
* **Shopping Cart**: Dynamic shopping cart with real-time price calculations and quantity adjustments.
* **Save for Later**: Wishlist saving functionality on product cards.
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
* **Database Auto-Seeding**: Automatically seeds Firestore collection on empty database requests, or manually via `npm run seed` / `POST /api/seed`.

### Week 6 Enhancements (User Authentication, Order Management & Live Deployment)
* **User Authentication (JWT & Bcrypt)**:
  * User Registration (`POST /api/auth/register`): Hashes user passwords with `bcryptjs` and saves account data.
  * User Login (`POST /api/auth/login`): Verifies credentials and generates a signed JSON Web Token (JWT).
  * Session Persistence: Stores JWT token and user profile in browser `localStorage`.
* **Route Protection**:
  * Protected Routes (`ProtectedRoute.jsx`): Restricts access to `/cart` and `/checkout` pages to authenticated users only.
  * Automatic Redirects: Unauthenticated users are redirected to `/login` with an alert message.
* **Order Management & DB Integration**:
  * Order Model (`Order.js`): Standardized order structure (`user`, `products`, `totalPrice`, `shippingDetails`, `status`, `createdAt`).
  * Place Order API (`POST /api/orders`): Saves order data directly to Firebase Firestore (or in-memory storage) on checkout.
  * Order Confirmation: Displays an animated success modal with the generated Order ID and purchase summary.
* **Centralized API Base URL & Deployment Ready**:
  * Environment Config (`src/config/api.js`): Uses `VITE_API_URL` for live deployment and falls back to `http://localhost:5000/api` during local development.

---

## 📄 Pages

| Page | Route | Access | Description |
| :--- | :--- | :--- | :--- |
| **Home** | `/` | Public | Hero banner, featured products, category blocks, deals section, regional suppliers, newsletter |
| **Product Listing** | `/products` | Public | Catalog view with live search, category/price/brand filters, and grid/list toggles |
| **Product Details** | `/products/:id` | Public | Detailed product overview, image preview, stock status, ratings, description, quantity selector |
| **Shopping Cart** | `/cart` | 🔒 Protected | Item list, quantity adjustments, item removal, discount code input, order subtotal |
| **Login** | `/login` | Public | User sign-in interface with JWT authentication & validation |
| **Signup** | `/signup` | Public | Account registration form with field validation & password hashing |
| **Checkout** | `/checkout` | 🔒 Protected | Shipping info form, order review, payment method selection, database order creation |

---

## 🛠️ Tech Stack

* **Frontend**: React 18, Vite, Tailwind CSS, React Router DOM (`HashRouter`), Lucide React, React Country Flag, React World Flags
* **State Management**: React Context API (`CartContext`, `AuthContext`)
* **Backend**: Node.js, Express.js, CORS, Dotenv, JWT (`jsonwebtoken`), Password Hashing (`bcryptjs`)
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
├── backend/                        # Express Server & Firebase Setup
│   ├── config/
│   │   └── firebase.js             # Firebase Admin SDK initialization & credential check
│   ├── models/
│   │   └── Product.js              # Product Schema definition
│   ├── .env.example                # Template for environment configuration
│   ├── package.json                # Express backend dependencies & scripts
│   ├── seed.js                     # Firestore database seed script (npm run seed)
│   └── server.js                   # Main Express application & REST API routes
│
├── public/                         # Public Assets
│   └── images/                     # Product images (tshirt.jpg, camera.jpg, laptop.jpg, etc.)
│
├── src/                            # React Application Source Code
│   ├── components/                 # Reusable UI Components
│   │   ├── Navbar.jsx              # Main header navigation
│   │   ├── MobileNavbar.jsx        # Mobile header navigation
│   │   ├── Drawer.mobile.jsx       # Mobile slide-out drawer
│   │   ├── FilterSidebar.jsx       # Category, Brand, Price, and Rating sidebar filters
│   │   ├── ProductCard.jsx         # Product preview grid/list card
│   │   ├── CartItem.jsx            # Cart item row component
│   │   ├── CartSummary.jsx         # Cart total & checkout breakdown
│   │   ├── ToastNotification.jsx   # UI notification alert
│   │   ├── Footer.jsx              # Application footer
│   │   ├── Newsletter.jsx          # Email newsletter subscription box
│   │   ├── SalesSection.jsx        # Promotional sales section
│   │   ├── BlockItemsGroup.jsx     # Home & Outdoor section component
│   │   └── BlockItemsGroup2.jsx    # Consumer Electronics section component
│   │
│   ├── context/                    # React Context API State Management
│   │   ├── CartContext.jsx         # Cart state (add, remove, update qty, clear)
│   │   └── AuthContext.jsx         # User authentication state
│   │
│   ├── pages/                      # Page Components
│   │   ├── HomePage.jsx            # Main landing page
│   │   ├── ProductListingPage.jsx  # Products catalog with search & filters
│   │   ├── ProductDetailPage.jsx   # Detailed product view
│   │   ├── CartPage.jsx            # Shopping cart overview
│   │   ├── LoginPage.jsx           # User sign-in page
│   │   ├── SignupPage.jsx          # User registration page
│   │   └── CheckoutPage.jsx        # Order checkout page
│   │
│   ├── utils/
│   │   └── helpers.js              # Helper functions (img(), formatPrice(), etc.)
│   ├── App.jsx                     # Route definitions & HashRouter setup
│   ├── main.jsx                    # Application entry point with Context Providers
│   └── index.css                   # Global Tailwind CSS styles
│
├── .gitignore                      # Git ignore rules
├── README.md                       # Project documentation
├── package.json                    # Frontend dependencies & build scripts
├── tailwind.config.js              # Tailwind CSS configuration
└── vite.config.js                  # Vite bundler configuration
```

---

## ⚙️ Installation & Setup

### 1. Setup Backend

```bash
# Navigate to backend directory
cd backend

# Install backend dependencies
npm install

# (Optional) Seed Cloud Firestore database
npm run seed

# Start Express server
npm start
```
The backend server runs on `http://localhost:5000`.

### 2. Setup Frontend

```bash
# Open a terminal in the root project directory
npm install

# Start Vite development server
npm run dev
```
The frontend application will open on `http://localhost:5173`.

---

## 🚀 Live Deployment Guide

### Backend Hosting Platform Comparison: Render vs Railway

| Feature | **Render** (Recommended for Portfolios) | **Railway** |
| :--- | :--- | :--- |
| **Free Tier** | Free Web Service (no credit card required) | $5 / 500 hours trial credit |
| **Ease of Setup** | Extremely simple GitHub import | Very easy GitHub import |
| **Cold Starts** | Goes to sleep after 15 min inactivity (~30s wake up) | No sleeping while credits last |
| **Monorepo Support** | Easy (Set Root Directory = `backend`) | Easy (Set Root Directory = `backend`) |

> 💡 **Recommendation for your project:**
> - Use **Render** if you want a **100% free, permanent URL** that stays online indefinitely for portfolio showcases without needing a trial renewal or credit card.
> - Use **Railway** if you prefer faster deployments without any initial 30-second cold starts while trial credits last.

---

### Option A: Deploying Backend to Render
1. Push your repository to GitHub.
2. Sign up at [Render.com](https://render.com) with GitHub.
3. Click **New +** → **Web Service**.
4. Connect your `ecommerce-frontend-main` GitHub repository.
5. Configure deployment settings:
   - **Name**: `ecommerce-backend-api`
   - **Root Directory**: `backend`
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start` (or `node server.js`)
6. Add Environment Variables under **Advanced**:
   - `PORT` = `5000`
   - `JWT_SECRET` = `your_secret_jwt_key_2026`
   - `FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL`, `FIREBASE_PRIVATE_KEY` (if using Cloud Firestore)
7. Click **Create Web Service**. Once deployed, copy your live backend URL (e.g. `https://ecommerce-backend-api.onrender.com`).

---

### Option B: Deploying Backend to Railway
1. Sign up at [Railway.app](https://railway.app) with GitHub.
2. Click **New Project** → **Deploy from GitHub repo**.
3. Select your repository `ecommerce-frontend-main`.
4. In Settings:
   - **Root Directory**: `backend`
   - **Start Command**: `npm start`
5. In Variables, add:
   - `PORT` = `5000`
   - `JWT_SECRET` = `your_secret_jwt_key_2026`
6. Under **Networking**, click **Generate Domain**.
7. Copy your Railway live URL (e.g. `https://ecommerce-backend-production.up.railway.app`).

---

### Deploying Frontend to Vercel / Netlify
1. Log into [Vercel](https://vercel.com) or [Netlify](https://netlify.com) with GitHub.
2. Import your GitHub repository.
3. Set Build Settings:
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Add Environment Variable:
   - `VITE_API_URL` = `https://your-deployed-backend-url/api` (your Render or Railway backend URL)
5. Click **Deploy**. Test your live site end-to-end!

---

## 📹 Video Demo & Submission Checklist

- [x] Full-stack application connected with JWT auth & orders.
- [x] User registration & login with password hashing.
- [x] Route protection for Cart and Checkout.
- [x] Orders saved to backend database on Place Order.
- [ ] Live deployed frontend URL (Vercel/Netlify).
- [ ] Live deployed backend URL (Render/Railway).
- [ ] Record a 3-5 minute walkthrough video demonstrating all features and include link in submission.

---

## 📄 License

This project was developed for educational and learning purposes.

⭐ If you found this repository helpful, consider giving it a star on GitHub!