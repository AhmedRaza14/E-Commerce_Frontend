const { db, isFirebaseConnected } = require('./config/firebase')

const sampleProducts = [
  {
    id: 1,
    name: 'Classic Cotton T-Shirt',
    price: 10.3,
    originalPrice: null,
    discount: null,
    image: 'tshirt.jpg',
    description: 'Soft, breathable cotton t-shirt available in multiple colors. Perfect for everyday casual wear.',
    category: 'Clothing',
    stock: 45,
    rating: 4.2,
    brand: 'Samsung',
  },
  {
    id: 2,
    name: 'Denim Travel Backpack',
    price: 34.0,
    originalPrice: null,
    discount: null,
    image: 'backpack.jpg',
    description: 'Durable denim backpack with multiple compartments, padded straps, and a water-resistant finish.',
    category: 'Clothing',
    stock: 20,
    rating: 4.5,
    brand: 'Apple',
  },
  {
    id: 3,
    name: 'GoPro HERO6 4K Action Camera',
    price: 99.5,
    originalPrice: 114.43,
    discount: -15,
    image: 'camera.jpg',
    description: 'Professional 4K action camera with waterproof housing and voice control, built for adventure.',
    category: 'Electronics',
    stock: 12,
    rating: 4.8,
    brand: 'Huawei',
  },
  {
    id: 4,
    name: 'Electric Kettle 1200W',
    price: 80.95,
    originalPrice: 93.09,
    discount: -15,
    image: 'kettle.jpg',
    description: 'Fast-boiling electric kettle with auto shutoff and boil-dry protection for everyday kitchen use.',
    category: 'Home & Kitchen',
    stock: 30,
    rating: 4.1,
    brand: 'Pocco',
  },
  {
    id: 5,
    name: 'Canon EOS 2000 DSLR Camera',
    price: 998.0,
    originalPrice: 1147.7,
    discount: -15,
    image: 'phone1.jpg',
    description: 'Professional DSLR camera with 10x optical zoom, 4K video recording, and built-in WiFi.',
    category: 'Electronics',
    stock: 8,
    rating: 4.9,
    brand: 'Lenovo',
  },
  {
    id: 6,
    name: 'Apple iPhone 12 Pro 256GB',
    price: 799.0,
    originalPrice: 918.85,
    discount: -15,
    image: 'phone2.jpg',
    description: 'Flagship smartphone with a triple camera system, 5G connectivity, and a stunning ProMotion display.',
    category: 'Electronics',
    stock: 15,
    rating: 4.7,
    brand: 'Apple',
  },
  {
    id: 7,
    name: 'Huawei P30 Lite',
    price: 249.0,
    originalPrice: 286.35,
    discount: -15,
    image: 'phone3.jpg',
    description: 'Mid-range smartphone with an impressive triple camera setup and long-lasting battery life.',
    category: 'Electronics',
    stock: 25,
    rating: 4.3,
    brand: 'Huawei',
  },
  {
    id: 8,
    name: 'MacBook Pro 16" Space Gray',
    price: 1999.0,
    originalPrice: 2298.85,
    discount: -15,
    image: 'laptop.jpg',
    description: 'Powerful laptop for professionals featuring the M2 Pro chip, 16GB RAM, and a Liquid Retina XDR display.',
    category: 'Electronics',
    stock: 6,
    rating: 4.9,
    brand: 'Apple',
  },
  {
    id: 9,
    name: 'Smart Watch Series 7',
    price: 249.0,
    originalPrice: 286.35,
    discount: -15,
    image: 'smartwatch.jpg',
    description: 'Advanced smartwatch with heart rate monitoring, built-in GPS, and 50m water resistance.',
    category: 'Electronics',
    stock: 18,
    rating: 4.6,
    brand: 'Samsung',
  },
  {
    id: 10,
    name: 'Wireless Over-Ear Headphones',
    price: 59.99,
    originalPrice: 68.99,
    discount: -15,
    image: 'headphones.jpg',
    description: 'Comfortable wireless headphones with noise isolation and up to 20 hours of battery life.',
    category: 'Electronics',
    stock: 0,
    rating: 4.0,
    brand: 'Pocco',
  },
  {
    id: 11,
    name: "Men's Winter Jacket",
    price: 65.0,
    originalPrice: 74.75,
    discount: -15,
    image: 'jacket.jpg',
    description: 'Warm, water-resistant winter coat with a comfortable fit, ideal for cold weather.',
    category: 'Clothing',
    stock: 22,
    rating: 4.4,
    brand: 'Lenovo',
  },
  { id: 12, name: "Soft chairs", price: 19, originalPrice: 25.0, discount: -20, image: "chair1.jpg", description: "Comfortable soft seating chair for home living rooms.", category: "Home & Kitchen", stock: 15, rating: 4.3, brand: "Generic" },
  { id: 13, name: "Sofa & chair", price: 19, originalPrice: 25.0, discount: -20, image: "sofa.jpg", description: "Cozy sofa set item for indoor relaxation.", category: "Home & Kitchen", stock: 10, rating: 4.4, brand: "Generic" },
  { id: 14, name: "Kitchen dishes", price: 19, originalPrice: 25.0, discount: -20, image: "dishes.jpg", description: "Durable ceramic dish set for modern dining.", category: "Home & Kitchen", stock: 25, rating: 4.5, brand: "Generic" },
  { id: 15, name: "Smart watches", price: 19, originalPrice: 25.0, discount: -20, image: "smartwatch.jpg", description: "Budget smart tracker watch with fitness metrics.", category: "Electronics", stock: 30, rating: 4.1, brand: "Samsung" },
  { id: 16, name: "Kitchen mixer", price: 100, originalPrice: 120.0, discount: -15, image: "mixer.jpg", description: "High-speed electric mixer for cooking and baking.", category: "Home & Kitchen", stock: 8, rating: 4.7, brand: "Pocco" },
  { id: 17, name: "Blenders", price: 39, originalPrice: 48.0, discount: -18, image: "blender.jpg", description: "Multi-function smoothie blender with stainless blades.", category: "Home & Kitchen", stock: 14, rating: 4.2, brand: "Pocco" },
  { id: 18, name: "Home appliance", price: 19, originalPrice: 25.0, discount: -20, image: "appliance.jpg", description: "Compact home utility appliance for daily tasks.", category: "Home & Kitchen", stock: 20, rating: 4.0, brand: "Generic" },
  { id: 19, name: "Coffee maker", price: 10, originalPrice: 15.0, discount: -30, image: "coffee.jpg", description: "Quick drip coffee maker for morning fresh brew.", category: "Home & Kitchen", stock: 18, rating: 4.6, brand: "Pocco" },
  { id: 20, name: "Smart watches Tech", price: 19, originalPrice: 25.0, discount: -20, image: "smartwatch.jpg", description: "Smart wearable tech with health monitoring.", category: "Electronics", stock: 12, rating: 4.5, brand: "Samsung" },
  { id: 21, name: "Cameras", price: 89, originalPrice: 105.0, discount: -15, image: "camera.jpg", description: "HD digital camera for crisp photography.", category: "Electronics", stock: 15, rating: 4.6, brand: "Huawei" },
  { id: 22, name: "Headphones", price: 70, originalPrice: 85.0, discount: -18, image: "headphones.jpg", description: "Stereo sound over-ear headphones.", category: "Electronics", stock: 22, rating: 4.3, brand: "Apple" },
  { id: 23, name: "Smart watches Pro", price: 90, originalPrice: 110.0, discount: -18, image: "smartwatch.jpg", description: "Pro series smartwatch with AMOLED display.", category: "Electronics", stock: 16, rating: 4.8, brand: "Apple" },
  { id: 24, name: "Gaming set", price: 35, originalPrice: 45.0, discount: -22, image: "headphones.jpg", description: "Immersive audio gaming headset set.", category: "Electronics", stock: 9, rating: 4.4, brand: "Lenovo" },
  { id: 25, name: "Laptops & PC", price: 340, originalPrice: 399.0, discount: -15, image: "laptop.jpg", description: "High-performance PC laptop for study and work.", category: "Electronics", stock: 7, rating: 4.7, brand: "Lenovo" },
  { id: 26, name: "Smartphones", price: 19, originalPrice: 25.0, discount: -20, image: "phone2.jpg", description: "Slim smartphone with dual SIM support.", category: "Electronics", stock: 20, rating: 4.2, brand: "Huawei" },
  { id: 27, name: "Electric kettle Tech", price: 240, originalPrice: 280.0, discount: -14, image: "kettle.jpg", description: "Premium temperature control electric kettle.", category: "Home & Kitchen", stock: 11, rating: 4.8, brand: "Pocco" },
]

async function seedFirestore() {
  if (!isFirebaseConnected || !db) {
    console.error(' Cannot seed: Firebase Admin SDK is not initialized.')
    console.error(' Please place serviceAccountKey.json in /backend or configure .env variables.')
    process.exit(1)
  }

  try {
    console.log(' Starting Firebase Firestore seeding in numeric ascending order...')
    const productsRef = db.collection('products')

    // Delete existing unpadded documents if any
    const existing = await productsRef.get()
    const deleteBatch = db.batch()
    existing.forEach((doc) => deleteBatch.delete(doc.ref))
    await deleteBatch.commit()

    // Sort products array by id ascending
    sampleProducts.sort((a, b) => a.id - b.id)

    // Batch write to Firestore using padded document IDs (e.g. "001", "002", ... "027")
    const batch = db.batch()

    for (const prod of sampleProducts) {
      // Document ID padded with zeroes so Firestore Console also orders them 001 to 027
      const docId = String(prod.id).padStart(3, '0')
      const docRef = productsRef.doc(docId)
      batch.set(docRef, prod, { merge: true })
    }

    await batch.commit()
    console.log(` Successfully seeded ${sampleProducts.length} product documents (001 - 027) into Firestore in ASCENDING order!`)
    process.exit(0)
  } catch (err) {
    console.error(' Error seeding Firestore:', err.message)
    process.exit(1)
  }
}

seedFirestore()
