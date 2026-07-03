# 🛒 React eCommerce Frontend (Static)

A modern, fully responsive **eCommerce web application** built with **React**, **Vite**, and **Tailwind CSS**. This project delivers a professional online shopping experience with a clean UI, reusable components, product browsing, shopping cart, and mobile‑first navigation – all powered by **static data** and **client‑side routing**.

> **Note:** This is a frontend‑only showcase. All product data, cart items, and user interactions are simulated with local state and mock data. No backend or database is required.

## 🚀 Live Demo

🔗 **https://muhammadhuzaifayousaf.github.io/ecommerce-frontend/**

## 📖 Project Documentation

📄 **https://drive.google.com/file/d/1g6lAi9o9RGVqysEF54cbjk7uEjh9v9Pd/**

## ✨ Features

* **Fully responsive layout** – optimised for desktop, tablet, and mobile
* **Two separate navigation components:**
  - `Navbar.jsx` – desktop navigation with language/country dropdowns and category links
  - `MobileNavbar.jsx` – mobile header, search bar, category chips, and a side drawer with full menu
* **Product listing** with category filtering and search
* **Product detail page** with image gallery and description
* **Shopping cart** with quantity management and total calculation (using `CartContext`)
* **Save for later** (wishlist) functionality
* **Deals and offers** section with countdown timer
* **Home & Outdoor** and **Consumer Electronics** sections
* **Supplier inquiry** banner with contact form
* **Regional suppliers** section with country flags
* **Reusable components** – `ProductCard`, `CartItem`, `FilterSidebar`, `StarRating`, etc.
* **Client‑side routing** with React Router
* **Static mock data** – no backend needed

## 📄 Pages & Routes

| Page                | Route             |
|---------------------|-------------------|
| Home                | `/`               |
| Product Listing     | `/products`       |
| Product Details     | `/products/:id`   |
| Shopping Cart       | `/cart`           |

## 🛠️ Tech Stack

* **React 18** – UI library
* **Vite** – build tool and dev server
* **Tailwind CSS** – utility‑first styling
* **React Router DOM** – client‑side routing
* **Lucide React** – icon library
* **React World Flags** – flag emoji support (or custom emoji fallback)
* **Context API** – global state for cart
* **GitHub Pages** – deployment

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.jsx           # Desktop navigation (top bar + main header)
│   ├── MobileNavbar.jsx     # Mobile header, search, chips, and drawer
│   ├── Drawer.mobile.jsx    # (Deprecated) – now integrated into MobileNavbar
│   ├── BlockItemsGroup.jsx
│   ├── BlockItemsGroup2.jsx
│   ├── CartItem.jsx
│   ├── CartSummary.jsx
│   ├── DiscountBanner.jsx
│   ├── FilterSidebar.jsx
│   ├── Footer.jsx
│   ├── Newsletter.jsx
│   ├── ProductCard.jsx
│   ├── SalesSection.jsx
│   ├── SavedProducts.jsx
│   ├── SectionCountry.jsx
│   ├── SectionService.jsx
│   ├── ServiceFeatures.jsx
│   └── StarRating.jsx
├── context/
│   └── CartContext.jsx      # Cart state provider
├── data/
│   ├── cartData.js          # Mock cart items
│   └── products.js          # Mock product catalogue
├── pages/
│   ├── CartPage.jsx
│   ├── HomePage.jsx
│   ├── ProductDetailPage.jsx
│   └── ProductListingPage.jsx
├── App.jsx
├── main.jsx
└── index.css
```

## 🧩 Key Components

### `Navbar.jsx`
- Desktop‑only navigation (visible on `md:` breakpoint and above)
- Top bar: language dropdown, country dropdown (with flag emojis), and static category links
- Main bar: brand logo, search bar, and action icons (Profile, Messages, Orders, Cart with badge)

### `MobileNavbar.jsx`
- Mobile‑only navigation (visible below `md:`)
- Header: back button (on sub‑pages) or hamburger menu (on home), brand, cart and profile icons
- Full‑screen search bar
- Scrollable category chips for quick filtering
- Side drawer with user profile, main menu, support links, and legal footer

### `CartContext.jsx`
- Provides `cartItems`, `addToCart`, `removeFromCart`, `updateQuantity`, `clearCart`, and total calculations

### `ProductCard.jsx`
- Displays product image, name, price, rating, and “Add to Cart” / “Save” buttons

## ⚙️ Installation & Setup

```bash
# Clone the repository
git clone https://github.com/muhammadhuzaifayousaf/ecommerce-frontend.git

# Navigate into the project
cd ecommerce-frontend

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will be available at `http://localhost:5173`.

## 📦 Building for Production

```bash
npm run build
```

The built files will be in the `dist` folder, ready for deployment.

## 👨‍💻 Author

**Muhammad Huzaifa Yousaf**  
- GitHub: [muhammadhuzaifayousaf](https://github.com/muhammadhuzaifayousaf)  
- LinkedIn: [Muhammad Huzaifa Yousaf](https://www.linkedin.com/in/muhammad-huzaifa-yousaf/)

## 📄 License

This project was created for **learning and educational purposes**. Feel free to use it as a reference for your own projects.

---

## ⭐ Support

If you found this project helpful, please consider giving it a ⭐ on GitHub!