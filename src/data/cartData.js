import { img } from "../utils/helpers";

const cartItems = [
  {
    id: 1,
    name: "T-shirts with multiple colors, for men and lady",
    image: img("tshirt.jpg"),
    seller: "Artel Market",
    size: "Medium",
    color: "Blue",
    material: "Plastic",
    qty: 2,
    price: 78.99,
  },
  {
    id: 2,
    name: "Solid Backpack blue jeans large size",
    image: img("backpack.jpg"),
    seller: "Best Factory LLC",
    size: "Medium",
    color: "Blue",
    material: "Plastic",
    qty: 1,
    price: 39,
  },
  {
    id: 3,
    name: "Water boiler black for kitchen",
    image: img("kettle.jpg"),
    seller: "Artel Market",
    size: "Medium",
    color: "Blue",
    material: "Plastic",
    qty: 1,
    price: 170.5,
  },
];

// Note: ids below match the real products in src/data/products.json,
// so clicking a "Saved for later" card links to the correct product page.
export const savedProducts = [
  {
    id: 3,
    name: "GoPro HERO6 4K Action Camera",
    image: "camera.jpg", // raw filename — img() is applied where it's rendered
    price: 99.5,
  },
  {
    id: 6,
    name: "Apple iPhone 12 Pro 256GB",
    image: "phone2.jpg",
    price: 99.5,
  },
  {
    id: 9,
    name: "Smart Watch Series 7",
    image: "smartwatch.jpg",
    price: 99.5,
  },
  {
    id: 8,
    name: "MacBook Pro 16\" Space Gray",
    image: "laptop.jpg",
    price: 99.5,
  },
];

export default cartItems;