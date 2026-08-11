/**
 * Backward-compatibility re-export.
 * CartContext has been moved to src/features/cart/CartContext.jsx
 * as part of the Week 07 feature-based architecture refactor.
 * This file re-exports everything so existing imports still work.
 */
export { CartProvider, useCart } from '../features/cart/CartContext'