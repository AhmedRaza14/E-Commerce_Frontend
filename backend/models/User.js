/**
 * User Data Helper & Validator
 * Model representation for User authentication
 * Fields: name, email, password (hashed), createdAt
 */

class User {
  constructor({ id, name, email, password, createdAt }) {
    this.id = id || String(Date.now());
    this.name = name;
    this.email = email ? email.toLowerCase().trim() : '';
    this.password = password; // Hashed password
    this.createdAt = createdAt || new Date().toISOString();
  }

  static validate({ name, email, password }) {
    const errors = [];
    if (!name || !name.trim()) errors.push('Name is required');
    if (!email || !email.trim()) {
      errors.push('Email is required');
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email.trim())) errors.push('Invalid email address format');
    }
    if (!password || password.length < 6) errors.push('Password must be at least 6 characters long');
    return errors;
  }

  toPublicJSON() {
    return {
      id: this.id,
      name: this.name,
      email: this.email,
      createdAt: this.createdAt
    };
  }
}

module.exports = User;
