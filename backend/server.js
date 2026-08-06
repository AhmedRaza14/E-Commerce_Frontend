const express = require('express')
const cors = require('cors')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
require('dotenv').config()

const { db, isFirebaseConnected } = require('./config/firebase')
const User = require('./models/User')
const Order = require('./models/Order')

const app = express()
const PORT = process.env.PORT || 5000
const JWT_SECRET = process.env.JWT_SECRET || 'supersecretjwtkey_ecom2026'

// In-memory collections for User & Order fallback when Firestore is offline
const inMemoryUsers = []
const inMemoryOrders = []

// ── Middlewares ─────────────────────────────────────────────────────────────
app.use(cors())
app.use(express.json())

// Sample fallback products if Firestore credentials are not yet supplied in .env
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
  // Home and Outdoor Items
  { id: 12, name: "Soft chairs", price: 19, originalPrice: 25.0, discount: -20, image: "chair1.jpg", description: "Comfortable soft seating chair for home living rooms.", category: "Home & Kitchen", stock: 15, rating: 4.3, brand: "Generic" },
  { id: 13, name: "Sofa & chair", price: 19, originalPrice: 25.0, discount: -20, image: "sofa.jpg", description: "Cozy sofa set item for indoor relaxation.", category: "Home & Kitchen", stock: 10, rating: 4.4, brand: "Generic" },
  { id: 14, name: "Kitchen dishes", price: 19, originalPrice: 25.0, discount: -20, image: "dishes.jpg", description: "Durable ceramic dish set for modern dining.", category: "Home & Kitchen", stock: 25, rating: 4.5, brand: "Generic" },
  { id: 15, name: "Smart watches", price: 19, originalPrice: 25.0, discount: -20, image: "smartwatch.jpg", description: "Budget smart tracker watch with fitness metrics.", category: "Electronics", stock: 30, rating: 4.1, brand: "Samsung" },
  { id: 16, name: "Kitchen mixer", price: 100, originalPrice: 120.0, discount: -15, image: "mixer.jpg", description: "High-speed electric mixer for cooking and baking.", category: "Home & Kitchen", stock: 8, rating: 4.7, brand: "Pocco" },
  { id: 17, name: "Blenders", price: 39, originalPrice: 48.0, discount: -18, image: "blender.jpg", description: "Multi-function smoothie blender with stainless blades.", category: "Home & Kitchen", stock: 14, rating: 4.2, brand: "Pocco" },
  { id: 18, name: "Home appliance", price: 19, originalPrice: 25.0, discount: -20, image: "appliance.jpg", description: "Compact home utility appliance for daily tasks.", category: "Home & Kitchen", stock: 20, rating: 4.0, brand: "Generic" },
  { id: 19, name: "Coffee maker", price: 10, originalPrice: 15.0, discount: -30, image: "coffee.jpg", description: "Quick drip coffee maker for morning fresh brew.", category: "Home & Kitchen", stock: 18, rating: 4.6, brand: "Pocco" },
  // Consumer Electronics Items
  { id: 20, name: "Smart watches Tech", price: 19, originalPrice: 25.0, discount: -20, image: "smartwatch.jpg", description: "Smart wearable tech with health monitoring.", category: "Electronics", stock: 12, rating: 4.5, brand: "Samsung" },
  { id: 21, name: "Cameras", price: 89, originalPrice: 105.0, discount: -15, image: "camera.jpg", description: "HD digital camera for crisp photography.", category: "Electronics", stock: 15, rating: 4.6, brand: "Huawei" },
  { id: 22, name: "Headphones", price: 70, originalPrice: 85.0, discount: -18, image: "headphones.jpg", description: "Stereo sound over-ear headphones.", category: "Electronics", stock: 22, rating: 4.3, brand: "Apple" },
  { id: 23, name: "Smart watches Pro", price: 90, originalPrice: 110.0, discount: -18, image: "smartwatch.jpg", description: "Pro series smartwatch with AMOLED display.", category: "Electronics", stock: 16, rating: 4.8, brand: "Apple" },
  { id: 24, name: "Gaming set", price: 35, originalPrice: 45.0, discount: -22, image: "headphones.jpg", description: "Immersive audio gaming headset set.", category: "Electronics", stock: 9, rating: 4.4, brand: "Lenovo" },
  { id: 25, name: "Laptops & PC", price: 340, originalPrice: 399.0, discount: -15, image: "laptop.jpg", description: "High-performance PC laptop for study and work.", category: "Electronics", stock: 7, rating: 4.7, brand: "Lenovo" },
  { id: 26, name: "Smartphones", price: 19, originalPrice: 25.0, discount: -20, image: "phone2.jpg", description: "Slim smartphone with dual SIM support.", category: "Electronics", stock: 20, rating: 4.2, brand: "Huawei" },
  { id: 27, name: "Electric kettle Tech", price: 240, originalPrice: 280.0, discount: -14, image: "kettle.jpg", description: "Premium temperature control electric kettle.", category: "Home & Kitchen", stock: 11, rating: 4.8, brand: "Pocco" },
]

// ── Routes ──────────────────────────────────────────────────────────────────

// 1. Root route - Test endpoint
app.get('/', (req, res) => {
  res.send('Express + Firebase Firestore server is running and ready!')
})

// 2. GET /api/products — Fetch all products from Firebase Firestore in ASCENDING order by id
app.get('/api/products', async (req, res) => {
  try {
    const sortedSampleProducts = [...sampleProducts].sort((a, b) => (Number(a.id) || 0) - (Number(b.id) || 0))

    if (!isFirebaseConnected || !db) {
      // Fallback in-memory response if Firebase credentials not configured
      return res.json(sortedSampleProducts)
    }

    const snapshot = await db.collection('products').orderBy('id', 'asc').get()

    if (snapshot.empty) {
      // Auto-seed if collection is empty
      console.log(' Firestore collection empty. Auto-seeding sample products in ascending order...')
      const batch = db.batch()
      sortedSampleProducts.forEach((prod) => {
        const docId = String(prod.id).padStart(3, '0')
        const ref = db.collection('products').doc(docId)
        batch.set(ref, prod)
      })
      await batch.commit()
      return res.json(sortedSampleProducts)
    }

    const products = []
    snapshot.forEach((doc) => {
      products.push({ _firestoreId: doc.id, ...doc.data() })
    })

    // Strict numeric sort by id ascending (1, 2, 3, ... 27)
    products.sort((a, b) => (Number(a.id) || 0) - (Number(b.id) || 0))

    res.json(products)
  } catch (error) {
    console.error('Error fetching products from Firestore:', error)
    res.status(500).json({ message: 'Server error fetching products from Firestore', error: error.message })
  }
})

// 3. GET /api/products/:id — Fetch a single product by ID from Firestore
app.get('/api/products/:id', async (req, res) => {
  const { id } = req.params

  try {
    if (!isFirebaseConnected || !db) {
      const product = sampleProducts.find((p) => String(p.id) === id)
      if (!product) {
        return res.status(404).json({ message: `Product with ID '${id}' not found` })
      }
      return res.json(product)
    }

    // First try document ID lookup
    const docRef = db.collection('products').doc(id)
    const docSnap = await docRef.get()

    if (docSnap.exists) {
      return res.json({ _firestoreId: docSnap.id, ...docSnap.data() })
    }

    // Fallback: Query by numeric id field
    const numericId = Number(id)
    if (!isNaN(numericId)) {
      const querySnap = await db.collection('products').where('id', '==', numericId).get()
      if (!querySnap.empty) {
        const foundDoc = querySnap.docs[0]
        return res.json({ _firestoreId: foundDoc.id, ...foundDoc.data() })
      }
    }

    res.status(404).json({ message: `Product with ID '${id}' not found` })
  } catch (error) {
    console.error(`Error fetching product ${id} from Firestore:`, error)
    res.status(500).json({ message: 'Server error fetching product', error: error.message })
  }
})

// 4. POST /api/seed — Trigger manual Firestore database seeding
app.post('/api/seed', async (req, res) => {
  try {
    if (!isFirebaseConnected || !db) {
      return res.status(503).json({ message: 'Firebase Admin SDK not initialized. Place serviceAccountKey.json in /backend.' })
    }

    const batch = db.batch()
    sampleProducts.forEach((prod) => {
      const ref = db.collection('products').doc(String(prod.id))
      batch.set(ref, prod, { merge: true })
    })

    await batch.commit()
    res.json({ message: 'Firestore seeded successfully', count: sampleProducts.length })
  } catch (error) {
    res.status(500).json({ message: 'Error seeding Firestore', error: error.message })
  }
})

// 5. POST /api/auth/register — Register new user & return JWT token
app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, password } = req.body

    const validationErrors = User.validate({ name, email, password })
    if (validationErrors.length > 0) {
      return res.status(400).json({ message: validationErrors.join(', ') })
    }

    const cleanEmail = email.toLowerCase().trim()

    // Check if email already exists
    if (isFirebaseConnected && db) {
      const userQuery = await db.collection('users').where('email', '==', cleanEmail).get()
      if (!userQuery.empty) {
        return res.status(400).json({ message: 'User with this email already exists' })
      }
    } else {
      const existingUser = inMemoryUsers.find((u) => u.email === cleanEmail)
      if (existingUser) {
        return res.status(400).json({ message: 'User with this email already exists' })
      }
    }

    // Hash password with bcrypt
    const hashedPassword = await bcrypt.hash(password, 10)
    const newUser = new User({ name: name.trim(), email: cleanEmail, password: hashedPassword })

    if (isFirebaseConnected && db) {
      await db.collection('users').doc(newUser.id).set({
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        password: newUser.password,
        createdAt: newUser.createdAt,
      })
    } else {
      inMemoryUsers.push(newUser)
    }

    // Create JWT token
    const token = jwt.sign(
      { id: newUser.id, name: newUser.name, email: newUser.email },
      JWT_SECRET,
      { expiresIn: '7d' }
    )

    res.status(201).json({
      message: 'User registered successfully',
      token,
      user: newUser.toPublicJSON(),
    })
  } catch (error) {
    console.error('Error during registration:', error)
    res.status(500).json({ message: 'Server error registering user', error: error.message })
  }
})

// 6. POST /api/auth/login — User login & return JWT token
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({ message: 'Please provide both email and password' })
    }

    const cleanEmail = email.toLowerCase().trim()
    let foundUser = null

    if (isFirebaseConnected && db) {
      const userQuery = await db.collection('users').where('email', '==', cleanEmail).get()
      if (!userQuery.empty) {
        foundUser = userQuery.docs[0].data()
      }
    } else {
      foundUser = inMemoryUsers.find((u) => u.email === cleanEmail)
    }

    if (!foundUser) {
      return res.status(400).json({ message: 'Invalid email or password' })
    }

    // Verify hashed password
    const isPasswordValid = await bcrypt.compare(password, foundUser.password)
    if (!isPasswordValid) {
      return res.status(400).json({ message: 'Invalid email or password' })
    }

    // Sign JWT token
    const token = jwt.sign(
      { id: foundUser.id, name: foundUser.name, email: foundUser.email },
      JWT_SECRET,
      { expiresIn: '7d' }
    )

    res.json({
      message: 'Login successful',
      token,
      user: {
        id: foundUser.id,
        name: foundUser.name,
        email: foundUser.email,
        createdAt: foundUser.createdAt,
      },
    })
  } catch (error) {
    console.error('Error during login:', error)
    res.status(500).json({ message: 'Server error during login', error: error.message })
  }
})

// 7. POST /api/orders — Save new customer order to Firestore / In-Memory
app.post('/api/orders', async (req, res) => {
  try {
    const { user, products, totalPrice, shippingDetails } = req.body

    const validationErrors = Order.validate({ products, totalPrice })
    if (validationErrors.length > 0) {
      return res.status(400).json({ message: validationErrors.join(', ') })
    }

    const newOrder = new Order({
      user: user || { name: 'Customer', email: shippingDetails?.email || 'customer@example.com' },
      products,
      totalPrice,
      shippingDetails: shippingDetails || {},
      status: 'Confirmed',
    })

    if (isFirebaseConnected && db) {
      await db.collection('orders').doc(newOrder.id).set({
        id: newOrder.id,
        user: newOrder.user,
        products: newOrder.products,
        totalPrice: newOrder.totalPrice,
        shippingDetails: newOrder.shippingDetails,
        status: newOrder.status,
        createdAt: newOrder.createdAt,
      })
    } else {
      inMemoryOrders.push(newOrder)
    }

    console.log(` Order ${newOrder.id} placed successfully for ${newOrder.user.email || 'customer'}! Total: $${newOrder.totalPrice}`)

    res.status(201).json({
      message: 'Order created successfully',
      orderId: newOrder.id,
      order: newOrder,
    })
  } catch (error) {
    console.error('Error saving order:', error)
    res.status(500).json({ message: 'Server error creating order', error: error.message })
  }
})

// 8. GET /api/orders — Fetch orders list
app.get('/api/orders', async (req, res) => {
  try {
    if (isFirebaseConnected && db) {
      const snapshot = await db.collection('orders').orderBy('createdAt', 'desc').get()
      const orders = []
      snapshot.forEach((doc) => orders.push({ id: doc.id, ...doc.data() }))
      return res.json(orders)
    }
    res.json(inMemoryOrders)
  } catch (error) {
    res.status(500).json({ message: 'Error fetching orders', error: error.message })
  }
})

// 9. GET /api/users — Fetch all registered users in database
app.get('/api/users', async (req, res) => {
  try {
    if (isFirebaseConnected && db) {
      const snapshot = await db.collection('users').get()
      const users = []
      snapshot.forEach((doc) => {
        const u = doc.data()
        users.push({
          id: u.id || doc.id,
          name: u.name,
          email: u.email,
          passwordHash: u.password,
          createdAt: u.createdAt,
        })
      })
      return res.json(users)
    }
    res.json(
      inMemoryUsers.map((u) => ({
        id: u.id,
        name: u.name,
        email: u.email,
        passwordHash: u.password,
        createdAt: u.createdAt,
      }))
    )
  } catch (error) {
    res.status(500).json({ message: 'Error fetching users', error: error.message })
  }
})

// Initialize default demo user in database with hashed password
async function initDefaultUsers() {
  try {
    const defaultPasswordHash = await bcrypt.hash('password123', 10)
    const defaultUser = {
      id: 'user-001',
      name: 'John Doe',
      email: 'john@example.com',
      password: defaultPasswordHash,
      createdAt: new Date().toISOString(),
    }

    if (isFirebaseConnected && db) {
      const docRef = db.collection('users').doc(defaultUser.id)
      const docSnap = await docRef.get()
      if (!docSnap.exists) {
        await docRef.set(defaultUser)
        console.log(' Default demo user (john@example.com) seeded into Firestore users collection!')
      }
    } else {
      if (!inMemoryUsers.some((u) => u.email === defaultUser.email)) {
        inMemoryUsers.push(defaultUser)
      }
    }
  } catch (err) {
    console.error('Error initializing default user:', err.message)
  }
}
initDefaultUsers()

// ── Start Express Server ───────────────────────────────────────────────────
if (process.env.NODE_ENV !== 'production' || !process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(` Express + Firebase server is running on http://localhost:${PORT}`)
  })
}

module.exports = app



