const pool = require('../db');

const FALLBACK_CATEGORIES = [
  { id: 1, slug: 'pneumatic-fitting', name: 'Pneumatic Fitting', description: 'Authorized Wholesale Dealer of Metalwork Pneumatic Fitting and Legris Pneumatic Push Male Connector Fitting.' },
  { id: 2, slug: 'frl-unit', name: 'FRL Unit', description: 'Authorized Wholesale Dealer of industrial FRL Units & Pressure Switches.' },
  { id: 3, slug: 'polyurethane-pipe', name: 'Polyurethane Pipe', description: 'High-precision Legris Polyurethane Pipes for pneumatic fitting applications.' },
  { id: 4, slug: 'pneumatic-cylinder', name: 'Pneumatic Cylinder', description: 'Stainless steel Pneumatic Air Cylinders & Rodless Cylinders.' },
  { id: 5, slug: 'oil-free-air-compressors', name: 'Oil Free Air Compressors', description: '100% oil-free water-cooled reciprocating high-pressure air compressors.' },
  { id: 6, slug: 'legris-pneumatic-blow-gun', name: 'Pneumatic Blow Gun', description: 'Durable Legris Pneumatic Plastic Air Blow Guns for industrial cleaning.' },
  { id: 7, slug: 'air-pipe', name: 'Air Pipe', description: 'Parker Legris Transair Aluminum Compressed Air Piping Systems.' },
  { id: 8, slug: 'valves', name: 'Industrial Valves', description: 'Metalwork Solenoid Valves and Thread Angle Seat Valves.' },
];

class CategoryModel {
  static async findAll() {
    try {
      const [rows] = await pool.query('SELECT * FROM categories ORDER BY id ASC');
      return rows;
    } catch {
      return FALLBACK_CATEGORIES;
    }
  }
}

module.exports = CategoryModel;
