// ─────────────────────────────────────────────────────────────────────────────
// MOCK DATA — replace image filenames with your actual files in public/images/
// ─────────────────────────────────────────────────────────────────────────────

// Week 02: products now live in src/data/products.json (id, name, price,
// image, description, category, stock). This file imports that JSON and adds
// a few extra cosmetic fields (rating, brand, seller, specs...) that the
// existing UI components (ProductCard, ProductDetailPage) already expect,
// so nothing else in the app needs to change.
import productsData from './products.json'

export const navCategories = [
  'All category', 'Hot offers', 'Gift boxes', 'Projects', 'Menu item', 'Help',
]

export const heroCategories = [
  'Automobiles',
  'Clothes and wear',
  'Home interiors',
  'Computer and tech',
  'Tools, equipments',
  'Sports and outdoor',
  'Animal and pets',
  'Machinery tools',
  'More category',
]

// Built dynamically from products.json so the sidebar always matches the
// categories that actually exist in the data (fixes a bug where the old
// hardcoded list didn't match any real product category).
export const sidebarCategories = [...new Set(productsData.map((p) => p.category))].map(
  (name) => ({
    name,
    count: productsData.filter((p) => p.category === name).length,
  })
)

export const brands = ['Samsung', 'Apple', 'Huawei', 'Pocco', 'Lenovo']
export const features = ['Metallic', 'Plastic cover', '8GB Ram', 'Super power', 'Large Memory']
export const conditions = ['Any', 'Refurbished', 'Brand new', 'Old items']
export const ratingFilters = [5, 4, 3, 2]

export const products = productsData.map((p, i) => ({
  ...p, // id, name, price, image, description, category, stock
  originalPrice: p.price > 50 ? Math.round(p.price * 1.15 * 100) / 100 : null,
  rating: Math.round((4 + (i % 5) * 0.3) * 10) / 10,
  orders: 40 + i * 11,
  freeShipping: true,
  brand: ['Samsung', 'Apple', 'Huawei', 'Pocco', 'Lenovo'][i % 5],
  seller: ['Artel Market', 'Best factory LLC', 'Guanjoi Trading LLC'][i % 3],
  discount: p.price > 50 ? -15 : null,
  specs: { Category: p.category, Availability: p.stock > 0 ? 'In stock' : 'Out of stock' },
  features: ['Quality checked', 'Fast shipping', '30-day return policy'],
}))

// ─── Cart Data ───────────────────────────────────────────────────────────────

export const initialCartItems = [
  {
    id: 1,
    name: 'T-shirts with multiple colors, for men and lady',
    price: 78.99,
    qty: 9,
    size: 'medium',
    color: 'blue',
    material: 'Plastic',
    seller: 'Artel Market',
    image: 'tshirt.jpg',
  },
  {
    id: 2,
    name: 'T-shirts with multiple colors, for men and lady',
    price: 39.00,
    qty: 3,
    size: 'medium',
    color: 'blue',
    material: 'Plastic',
    seller: 'Best factory LLC',
    image: 'backpack.jpg',
  },
  {
    id: 3,
    name: 'T-shirts with multiple colors, for men and lady',
    price: 170.50,
    qty: 1,
    size: 'medium',
    color: 'blue',
    material: 'Plastic',
    seller: 'Artel Market',
    image: 'smartwatch.jpg',
  },
]

export const savedForLaterItems = [
  { id: 10, name: 'GoPro HERO6 4K Action Camera - Black', price: 99.50, image: 'phone1.jpg' },
  { id: 11, name: 'GoPro HERO6 4K Action Camera - Black', price: 99.50, image: 'phone2.jpg' },
  { id: 12, name: 'GoPro HERO6 4K Action Camera - Black', price: 99.50, image: 'smartwatch.jpg' },
  { id: 13, name: 'GoPro HERO6 4K Action Camera - Black', price: 99.50, image: 'laptop.jpg' },
]

// ─── Home Page Data ──────────────────────────────────────────────────────────

export const dealProducts = [
  { id: 1, name: 'Smart watches', image: 'smartwatch.jpg', discount: -25, category: 'Men blazers' },
  { id: 2, name: 'Laptops',       image: 'laptop.jpg',     discount: -15, category: 'Laptops' },
  { id: 3, name: 'GoPro cameras', image: 'camera.jpg',     discount: -40, category: 'Cameras' },
  { id: 4, name: 'Headphones',    image: 'headphones.jpg', discount: -25, category: 'Headphones' },
  { id: 5, name: 'Canon cameras', image: 'phone1.jpg',     discount: -25, category: 'Canon cameras' },
]

export const homeOutdoorCategories = [
  { name: 'Soft chairs',    price: 19, image: 'chair1.jpg' },
  { name: 'Sofa & chair',   price: 19, image: 'sofa.jpg' },
  { name: 'Kitchen dishes', price: 19, image: 'dishes.jpg' },
  { name: 'Smart watches',  price: 19, image: 'smartwatch.jpg' },
  { name: 'Kitchen mixer',  price: 100, image: 'mixer.jpg' },
  { name: 'Blenders',       price: 39, image: 'blender.jpg' },
  { name: 'Home appliance', price: 19, image: 'appliance.jpg' },
  { name: 'Coffee maker',   price: 10, image: 'coffee.jpg' },
]

export const electronicsCategories = [
  { name: 'Smart watches', price: 19,  image: 'smartwatch.jpg' },
  { name: 'Cameras',       price: 89,  image: 'camera.jpg' },
  { name: 'Headphones',    price: 70,  image: 'headphones.jpg' },
  { name: 'Smart watches', price: 90,  image: 'smartwatch.jpg' },
  { name: 'Gaming set',    price: 35,  image: 'headphones.jpg' },
  { name: 'Laptops & PC',  price: 340, image: 'laptop.jpg' },
  { name: 'Smartphones',   price: 19,  image: 'phone2.jpg' },
  { name: 'Electric kettle', price: 240, image: 'kettle.jpg' },
]

export const suppliersRegion = [
  { country: "United Arab Emirates", domain: "shopname.ae", code: "AE" },
  { country: "Australia", domain: "shopname.au", code: "AU" },
  { country: "United States", domain: "shopname.us", code: "US" },
  { country: "Russia", domain: "shopname.ru", code: "RU" },
  { country: "Italy", domain: "shopname.it", code: "IT" },
  { country: "Denmark", domain: "shopname.dk", code: "DK" },
  { country: "France", domain: "shopname.fr", code: "FR" },
  { country: "China", domain: "shopname.cn", code: "CN" },
  { country: "Great Britain", domain: "shopname.co.uk", code: "GB" },
];

export const recommendedProducts = [
  { id: 1,  name: 'T-shirts with multiple colors, for men', price: 10.30, image: 'tshirt.jpg' },
  { id: 2,  name: 'Jeans shorts for men blue color',        price: 10.30, image: 'backpack.jpg' },
  { id: 3,  name: 'Brown winter coat medium size',          price: 12.50, image: 'jacket.jpg' },
  { id: 4,  name: 'Jeans bag for travel for men',           price: 34.00, image: 'backpack.jpg' },
  { id: 5,  name: 'Leather wallet',                         price: 99.00, image: 'wallet.jpg' },
  { id: 6,  name: 'Canon camera black 100x zoom',           price: 9.99,  image: 'camera.jpg' },
  { id: 7,  name: 'Headset for gaming with mic',            price: 8.99,  image: 'headphones.jpg' },
  { id: 8,  name: 'Smartwatch silver color modern',         price: 10.30, image: 'smartwatch.jpg' },
  { id: 9,  name: 'Blue wallet for men leather material',   price: 10.30, image: 'wallet.jpg' },
  { id: 10, name: 'Jeans bag for travel for men',           price: 80.95, image: 'kettle.jpg' },
]

export const savedForLater = products.slice(2, 6).map((p) => ({
  ...p,
  price: 99.5,
}));

// Week 02: "featured products" for the Home Page — first 6 products
// straight from products.json, used with useState in HomePage.jsx.
export const featuredProducts = products.slice(0, 6)