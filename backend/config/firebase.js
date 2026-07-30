const admin = require('firebase-admin')
const fs = require('fs')
const path = require('path')
require('dotenv').config({ path: path.join(__dirname, '../.env') })

let isFirebaseConnected = false
let db = null

function initializeFirebase() {
  if (admin.apps.length > 0) {
    return { db: admin.firestore(), isFirebaseConnected: true }
  }

  const serviceAccountPath = path.join(__dirname, '../serviceAccountKey.json')

  try {
    if (fs.existsSync(serviceAccountPath)) {
      // 1. Initialize using serviceAccountKey.json file if placed in /backend
      const serviceAccount = require(serviceAccountPath)
      admin.initializeApp({
        credential: admin.credential.cert(serviceAccount),
      })
      isFirebaseConnected = true
      console.log(' Firebase Admin SDK initialized with serviceAccountKey.json!')
    } else if (
      process.env.FIREBASE_PROJECT_ID &&
      process.env.FIREBASE_CLIENT_EMAIL &&
      process.env.FIREBASE_PRIVATE_KEY &&
      !process.env.FIREBASE_PRIVATE_KEY.includes('your-private-key')
    ) {
      // 2. Initialize using environment variables if configured in .env
      const privateKey = process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n')
      admin.initializeApp({
        credential: admin.credential.cert({
          projectId: process.env.FIREBASE_PROJECT_ID,
          clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
          privateKey: privateKey,
        }),
      })
      isFirebaseConnected = true
      console.log(' Firebase Admin SDK initialized with .env environment variables!')
    } else {
      console.log('  No valid Firebase credentials found (serviceAccountKey.json or .env vars).')
      console.log('  To connect to Cloud Firestore, download serviceAccountKey.json from Firebase Console and place it in the /backend folder.')
    }
  } catch (err) {
    console.error(' Firebase initialization error:', err.message)
  }

  if (isFirebaseConnected) {
    db = admin.firestore()
  }

  return { db, isFirebaseConnected }
}

const { db: firestoreDb, isFirebaseConnected: connected } = initializeFirebase()

module.exports = {
  admin,
  db: firestoreDb,
  isFirebaseConnected: connected,
  initializeFirebase,
}
