/**
 * Centralized API configuration for environment switching (Dev / Deployed Backend)
 * In development, defaults to 'http://localhost:5000/api'
 * In production (Vercel / Netlify), reads VITE_API_URL environment variable
 */
export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'
