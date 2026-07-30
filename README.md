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
* **Automatic Fallback Engine**: Serves a built-in dataset of 27 sample products if Firebase credentials are absent, ensuring offline availability.
* **Database Auto-Seeding**: Automatically seeds Firestore collection on empty database requests, or manually via `npm run seed` / `POST /api/seed`.
* **REST API Endpoints**: Endpoints for server health (`GET /`), fetching all products (`GET /api/products`), fetching single product by ID (`GET /api/products/:id`), and database seeding (`POST /api/seed`).
* **Loading & Error Handling**: Loading spinners and error retry alerts in frontend components when connecting to backend.

---

## 📄 Pages

| Page | Route | Description |
| :--- | :--- | :--- |
| **Home** | `/` | Hero banner, featured products, category blocks, deals section, regional suppliers, newsletter |
| **Product Listing** | `/products` | Catalog view with live search, category/price/brand filters, and grid/list toggles |
| **Product Details** | `/products/:id` | Detailed product overview, image preview, stock status, ratings, description, quantity selector |
| **Shopping Cart** | `/cart` | Item list, quantity adjustments, item removal, discount code input, order subtotal |
| **Login** | `/login` | User sign-in interface with validation and password visibility toggle |
| **Signup** | `/signup` | Account registration form with field validation |
| **Checkout** | `/checkout` | Shipping info form, order review, payment method selection |

---

## 🛠️ Tech Stack

* **Frontend**: React 18, Vite, Tailwind CSS, React Router DOM (`HashRouter`), Lucide React, React Country Flag, React World Flags
* **State Management**: React Context API (`CartContext`, `AuthContext`)
* **Backend**: Node.js, Express.js, CORS, Dotenv
* **Database**: Firebase Cloud Firestore (`firebase-admin` SDK)
* **Image Assets**: Local public assets (`public/images/`) with fallback placeholder handling

---

## 🔑 Environment Variables

To configure backend database connectivity, create a `.env` file in the `backend/` directory (`backend/.env`):

```env
# Server Configuration
PORT=5000

# Option 1: Place serviceAccountKey.json directly inside /backend folder (Recommended)
# Option 2: Set Firebase environment variables below:
FIREBASE_PROJECT_ID=your-firebase-project-id
FIREBASE_CLIENT_EMAIL=your-firebase-client-email@your-project.iam.gserviceaccount.com
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
```

---

## 📡 REST API Reference

The backend Express server runs on **`http://localhost:5000`**.

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/` | Health check endpoint returning server status |
| `GET` | `/api/products` | Fetch all products from Firestore (or sample products fallback) |
| `GET` | `/api/products/:id` | Fetch single product details by product ID |
| `POST` | `/api/seed` | Trigger manual batch seeding of Firestore products collection |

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

## 📄 License

This project was developed for educational and learning purposes.

⭐ If you found this repository helpful, consider giving it a star on GitHub!