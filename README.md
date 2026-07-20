# 🛒 React eCommerce Frontend (Static)

A modern, responsive eCommerce web application built with React, Vite, and Tailwind CSS. This project showcases a professional online shopping experience featuring a clean UI, reusable components, product browsing, shopping cart functionality, and mobile-first responsive design – powered by static data and client-side routing.

> **Note:** This is a frontend-only showcase intended for learning and demonstration purposes. All product data, cart items, and user interactions are simulated using local state and mock data. No backend or database is required.

## 🚀 Live Demo

🔗 **https://e-commerce-frontend-liard-six.vercel.app/**

## ✨ Features

* Fully responsive layout optimized for desktop, tablet, and mobile devices
* Two separate navigation components:
  - `Navbar.jsx` — Desktop navigation with language dropdowns, category links, separate logged-in user name display, and interchangeable Login/Logout action icons
  - `MobileNavbar.jsx` — Mobile header, search bar, category chips, and side drawer with full menu
* **Global Session Authentication (`AuthContext.jsx`)** — Manages active session details using `sessionStorage` (clears when the session/tab closes). Supporst local email/password registration lookup, mock Google login, and mock Facebook login.
* **Modern Form Validation** — Real-time validation for login, signup, and shipping details. Includes invalid field red-border highlights, error text blocks, and auto-clearing of error feedback on user key inputs.
* **Interactive Checkout Page (`CheckoutPage.jsx`)** — Dynamic calculations of subtotal, sales tax (5%), automatic 10% discount for orders > $100, and final total based on Cart items.
* **Animated Success Tick Modal** — Displays a satisfying, high-fidelity SVG animated drawing checkmark circle overlay confirming "Payment Received" on checkout completion.
* Product listing with category filtering and search functionality
* Product detail pages with image gallery and descriptions
* Shopping cart with quantity management and automatic total calculations (using CartContext)
* Save for later (wishlist) functionality
* Deals and offers section with countdown timer
* Home & Outdoor and Consumer Electronics product sections
* Reusable components including ProductCard, CartItem, FilterSidebar, StarRating, and more
* Client-side routing with React Router for seamless navigation

## 📄 Pages & Routes

| Page                | Route             |
|---------------------|-------------------|
| Home                | `/`               |
| Product Listing     | `/products`       |
| Product Details     | `/products/:id`   |
| Shopping Cart       | `/cart`           |
| User Login          | `/login`          |
| User Signup         | `/signup`         |
| Secure Checkout     | `/checkout`       |

## 🛠 Tech Stack

* React 18 — Modern UI library for building user interfaces
* Vite — Lightning-fast build tool and development server
* Tailwind CSS — Utility-first styling framework for rapid UI development
* React Router DOM — Client-side routing library
* Lucide React — Lightweight icon library
* React World Flags — Country flag display support
* Context API — Global state management for shopping cart and authentication
* GitHub Pages — Platform for hosting and deployment

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.jsx           # Desktop navigation with authentication states
│   ├── MobileNavbar.jsx     # Mobile navigation with drawer
│   ├── Drawer.mobile.jsx    # Legacy mobile drawer component
│   ├── BlockItemsGroup.jsx  # Product block component
│   ├── BlockItemsGroup2.jsx # Alternative product block
│   ├── CartItem.jsx         # Individual cart item display
│   ├── CartSummary.jsx      # Shopping cart overview component
│   ├── DiscountBanner.jsx   # Promotional banner
│   ├── FilterSidebar.jsx    # Product filtering UI
│   ├── Footer.jsx           # Site footer
│   ├── Newsletter.jsx       # Newsletter subscription form
│   ├── ProductCard.jsx      # Product display card
│   ├── SalesSection.jsx     # Special offers section
│   ├── SavedProducts.jsx    # Wishlist/saved items
│   ├── SectionCountry.jsx   # Regional suppliers section
│   ├── SectionService.jsx   # Services overview
│   ├── ServiceFeatures.jsx  # Features highlights
│   └── StarRating.jsx       # Star rating component
├── context/
│   ├── CartContext.jsx      # Cart state management provider
│   └── AuthContext.jsx      # Session-based login/signup state provider
├── data/
│   ├── cartData.js          # Mock cart items data
│   └── products.js          # Mock product catalog data
├── pages/
│   ├── HomePage.jsx         # Homepage component
│   ├── ProductListingPage.jsx # Product listing page
│   ├── ProductDetailPage.jsx # Product details page
│   ├── CartPage.jsx         # Shopping cart page
│   ├── LoginPage.jsx        # Login page with validation and Google/Facebook links
│   ├── SignupPage.jsx       # Signup page with validation
│   └── CheckoutPage.jsx     # Secure Checkout page with animated tick modal
├── App.jsx                  # Main application component with page routes
├── main.jsx                 # Application entry point wrapped in providers
└── index.css                # Global styles
```

## 🧩 Key Components

### `Navbar.jsx`
Desktop-only navigation component visible on breakpoints at md: and above
- Top bar: language dropdown, country dropdown with flags, and category links
- Main bar: brand logo, search bar, and action icons (Message, Orders, Cart, and interchangeable Login/Logout action)
- Conditionally shows the logged-in username separately on the left side of the icons group.

### `AuthContext.jsx`
Global state provider for authentication state
- Persists username in `sessionStorage` under `ecommerce-current-user` and registrations under `ecommerce-registered-users`.
- Provides `currentUser`, `login(email, password)`, `registerUser(name, email, password)`, and `logout()`.

### `CartContext.jsx`
Global state provider for shopping cart functionality
- Provides: `cartItems`, `addToCart`, `removeFromCart`, `updateQuantity`, `clearCart`
- Includes automatic total calculations and quantity management

### `ProductCard.jsx`
Reusable product display component
- Shows product image, name, price, star rating, and action buttons ("Add to Cart" and "Save")

## ⚙️ Installation & Setup

```bash
# Clone the repository
git clone https://github.com/AhmedRaza14/E-Commerce_Frontend.git

# Navigate into the project directory
cd ecommerce-frontend

# Install all required dependencies
npm install

# Start the development server
npm run dev
```

The application will be available at `http://localhost:5173` by default.

## 📦 Build for Production

```bash
# Build the optimized production bundle
npm run build
```

The built files will be generated in the `dist` folder, ready for deployment to hosting platforms.

## 👨💻 Author

**Ahmed Raza**
- GitHub: [Ahmed Raza](https://github.com/AhmedRaza14)

## 📄 License

This project is created for **learning and educational purposes**. Feel free to fork, modify, and use it as a reference for your own projects.

## ⭐ Support

If you found this project helpful, please consider giving it a ⭐ on [GitHub](https://github.com/AhmedRaza14/E-Commerce_Frontend)!