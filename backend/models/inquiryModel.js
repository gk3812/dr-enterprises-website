const pool = require('../db');

class InquiryModel {
  static async create({ name, company, phone, email, product_name, quantity, message }) {
    try {
      const [result] = await pool.query(
        'INSERT INTO inquiries (name, company, phone, email, product_name, quantity, message) VALUES (?, ?, ?, ?, ?, ?, ?)',
        [name, company || '', phone, email || '', product_name || '', quantity || '', message]
      );
      return { id: result.insertId, persisted: true };
    } catch {
      return { id: Date.now(), persisted: false };
    }
  }
}

module.exports = InquiryModel;
