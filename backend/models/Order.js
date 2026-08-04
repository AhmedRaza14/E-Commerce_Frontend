/**
 * Order Data Model & Validator
 * Fields: id, user, products, totalPrice, shippingDetails, status, createdAt
 */

class Order {
  constructor({ id, user, products, totalPrice, shippingDetails, status, createdAt }) {
    this.id = id || `ORD-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`;
    this.user = user || { name: 'Guest', email: 'guest@example.com' };
    this.products = products || [];
    this.totalPrice = Number(totalPrice) || 0;
    this.shippingDetails = shippingDetails || {};
    this.status = status || 'Pending';
    this.createdAt = createdAt || new Date().toISOString();
  }

  static validate({ products, totalPrice }) {
    const errors = [];
    if (!products || !Array.isArray(products) || products.length === 0) {
      errors.push('Order must contain at least one product item');
    }
    if (typeof totalPrice !== 'number' || totalPrice <= 0) {
      errors.push('Valid total price is required');
    }
    return errors;
  }
}

module.exports = Order;
