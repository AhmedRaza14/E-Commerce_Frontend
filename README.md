# 🛒 React eCommerce Frontend (Static)

A modern, responsive eCommerce web application built with React, Vite, and Tailwind CSS. This project showcases a professional online shopping experience featuring a clean UI, reusable components, product browsing, shopping cart functionality, and mobile-first responsive design – powered by static data and client-side routing.

> **Note:** This is a frontend-only showcase intended for learning and demonstration purposes. All product data, cart items, and user interactions are simulated using local state and mock data. No backend or database is required.

## 🚀 Live Demo

🔗 **https://e-commerce-frontend-liard-six.vercel.app/**

## ✨ Features

* Fully responsive layout optimized for desktop, tablet, and mobile devices
* Two separate navigation components:
  - `Navbar.jsx` — Desktop navigation with language/country dropdowns and category links
  - `MobileNavbar.jsx` — Mobile header, search bar, category chips, and side drawer with full menu
* Product listing with category filtering and search functionality
* Product detail pages with image gallery and descriptions
* Shopping cart with quantity management and automatic total calculations (using CartContext)
* Save for later (wishlist) functionality
* Deals and offers section with countdown timer
* Home & Outdoor and Consumer Electronics product sections
* Supplier inquiry banner with contact form
* Regional suppliers section with country flags
* Reusable components including ProductCard, CartItem, FilterSidebar, StarRating, and more
* Client-side routing with React Router for seamless navigation
* Static mock data – no backend server required

## 📄 Pages & Routes

| Page                | Route             |
|---------------------|-------------------|
| Home                | `/`               |
| Product Listing     | `/products`       |
| Product Details     | `/products/:id`   |
| Shopping Cart       | `/cart`           |

## 🛠 Tech Stack

* React 18 — Modern UI library for building user interfaces
* Vite — Lightning-fast build tool and development server
* Tailwind CSS — Utility-first styling framework for rapid UI development
* React Router DOM — Client-side routing library
* Lucide React — Lightweight icon library
* React World Flags — Country flag display support
* Context API — Global state management for the shopping cart
* GitHub Pages — Platform for hosting and deployment

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.jsx           # Desktop navigation component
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
│   └── CartContext.jsx      # Cart state management provider
├── data/
│   ├── cartData.js          # Mock cart items data
│   └── products.js          # Mock product catalog data
├── pages/
│   ├── CartPage.jsx         # Shopping cart page
│   ├── HomePage.jsx         # Homepage component
│   ├── ProductDetailPage.jsx # Product details page
│   └── ProductListingPage.jsx # Product listing page
├── App.jsx                  # Main application component
├── main.jsx                 # Application entry point
└── index.css                # Global styles
```

## 🧩 Key Components

### `Navbar.jsx`
Desktop-only navigation component visible on breakpoints at md: and above
- Top bar: language dropdown, country dropdown with flag emojis, and category links
- Main bar: brand logo, search bar, and action icons (Profile, Messages, Orders, Cart with badge)

### `MobileNavbar.jsx`
Mobile-first navigation component visible below md: breakpoint
- Header: back button (on sub-pages) or hamburger menu (on home), brand logo, cart, and profile icons
- Full-screen search bar for easy product discovery
- Scrollable category chips for quick filtering
- Side drawer with user profile section, main menu, support links, and legal footer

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