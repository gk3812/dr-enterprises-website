const pool = require('../db');

const FALLBACK_CATEGORIES = [
  { id: 1, slug: 'pneumatic-fitting', name: 'Pneumatic Fitting', description: 'Metalwork & Legris push-in fittings, brass series R/RL, stainless steel, and quick-release couplings.' },
  { id: 2, slug: 'frl-unit', name: 'FRL Unit', description: 'Metalwork SYNTESI, SKILLAIR, NEW DEAL, ONE series FRL units, precision regulators & pressure switches.' },
  { id: 3, slug: 'polyurethane-pipe', name: 'Polyurethane Pipe', description: 'High-precision Legris & AIRPipe LP Polyurethane tubing for pneumatic applications.' },
  { id: 4, slug: 'pneumatic-cylinder', name: 'Pneumatic Cylinder', description: 'Metalwork ISO 15552, ISO 6432, Compact CMPC, Rodless, Grippers & Electrical Actuators.' },
  { id: 5, slug: 'oil-free-air-compressors', name: 'Oil Free Air Compressors', description: '100% oil-free water-cooled reciprocating high-pressure air compressors.' },
  { id: 6, slug: 'legris-pneumatic-blow-gun', name: 'Pneumatic Blow Gun', description: 'Durable Legris & AIRPipe LP Pneumatic Air Blow Guns and hose reels.' },
  { id: 7, slug: 'air-pipe', name: 'Air Pipe', description: 'AIRpipe Aluminium Pipeline Network System, Parker Legris Transair & Aqua-Pipe.' },
  { id: 8, slug: 'valves', name: 'Industrial Valves', description: 'Metalwork Series 70, NAMUR, EB 80 Valve Islands, Solenoid & Thread Angle Seat Valves.' },
  { id: 9, slug: 'pneumatic-kits', name: 'Pneumatic Motion Kits', description: 'Pre-engineered Metalwork Kit Pneumatic Motion (PMC & PMR) assemblies.' },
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
