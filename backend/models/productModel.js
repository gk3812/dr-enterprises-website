const pool = require('../db');

const FALLBACK_PRODUCTS = [
  { id: 1, category_id: 1, category_slug: 'pneumatic-fitting', category_name: 'Pneumatic Fitting', name: 'Metalwork Pneumatic Fitting', subtitle: 'Legris Metalwork Pneumatic Fitting', price: '₹ 60', unit: 'Piece', moq: 'As per requirement', brand: 'Legris', description: 'We are a leading entity, occupied in presenting a wide range of Legris SS Tee Pneumatic Fitting. Available at reasonable prices with strict quality inspection.', specs: { Material: 'Stainless Steel / Plastic', Brand: 'Legris', Usage: 'Pneumatic Fitting', Media: 'Air', 'Corrosion Resistant': 'Yes' } },
  { id: 2, category_id: 1, category_slug: 'pneumatic-fitting', category_name: 'Pneumatic Fitting', name: 'Legris Pneumatic Push Male Connector Fitting', subtitle: 'Push-to-Connect Male Fitting', price: '₹ 60', unit: 'Piece', moq: 'As per requirement', brand: 'Legris', description: 'Leading provider of Legris Pneumatic Push Male Connector Fitting, known for longer life, durability, and nominal cost.', specs: { Material: 'Stainless Steel / Plastic', Brand: 'Legris', Usage: 'Pneumatic Fitting', Media: 'Air', 'Corrosion Resistant': 'Yes' } },
  { id: 3, category_id: 2, category_slug: 'frl-unit', category_name: 'FRL Unit', name: 'FRL Units & Pressure Switches', subtitle: 'Industrial Filter Regulator Lubricator', price: '₹ 2,500', unit: 'Unit', moq: '10 Units', brand: 'Industrial Standard', description: 'Authorized wholesale dealer of industrial-grade FRL Units & Pressure Switches designed for reliable compressed air preparation.', specs: { 'Usage/Application': 'Industrial', Category: 'Air Preparation', Availability: 'In Stock' } },
  { id: 4, category_id: 3, category_slug: 'polyurethane-pipe', category_name: 'Polyurethane Pipe', name: 'Legris Polyurethane Pipe', subtitle: 'For Pneumatic Fitting', price: '₹ 32', unit: 'Meter', moq: '100 Meters', brand: 'Legris', description: 'High-demand Legris Polyurethane Pipe, manufactured in varied patterns for superior flexibility and pneumatic performance.', specs: { Brand: 'Legris', 'Usage/Application': 'Pneumatic Fitting', 'Pack Type': 'Box', 'Hollow Sections': 'Circular' } },
  { id: 5, category_id: 4, category_slug: 'pneumatic-cylinder', category_name: 'Pneumatic Cylinder', name: 'Pneumatic Air Cylinder & Rodless Cylinders', subtitle: 'Metal Single Acting Pneumatic Air Cylinder', price: 'Ask Price', unit: 'Piece', moq: 'As per requirement', brand: 'Metal Work / Legris', description: 'First-class range of Metal Single Acting Pneumatic Air Cylinders and Rodless Cylinders offered at competitive wholesale rates.', specs: { Material: 'Stainless Steel', Media: 'Air', 'Corrosion Resistant': 'Yes' } },
  { id: 6, category_id: 5, category_slug: 'oil-free-air-compressors', category_name: 'Oil Free Air Compressors', name: 'Oil Free High Pressure Compressor', subtitle: 'Reciprocating Oil Free High Pressure Compressor (IAH Series)', price: 'Ask Price', unit: 'Unit', moq: '1 Unit', brand: 'Indo-Air Compressor', description: 'INDO-AIR IAH series 100% oil-free water-cooled reciprocating compressors for PET bottles, pharmaceuticals, food, and turbine pressurizing. Features sound-insulated canopy, star-delta electric panel, and Indo Numeric Control touch-screen MMI.', specs: { 'Horse Power': '40 HP', Brand: 'Indo-Air Compressor', 'Lubrication Style': 'Oil Free', 'Max Flow Rate': '51 - 120 cfm', Technology: 'Reciprocating' } },
  { id: 7, category_id: 6, category_slug: 'legris-pneumatic-blow-gun', category_name: 'Pneumatic Blow Gun', name: 'Legris Pneumatic Plastic Air Blow Gun', subtitle: 'Industrial Air Blow Gun', price: '₹ 250', unit: 'Piece', moq: 'As per requirement', brand: 'Legris', description: 'Broadly employed in the industry for their durable nature and ergonomic handling.', specs: { 'Body Material': 'Plastic', 'Packaging Type': 'Box', Media: 'Air' } },
  { id: 8, category_id: 7, category_slug: 'air-pipe', category_name: 'Air Pipe', name: 'Compressed Air Piping System', subtitle: 'Parker Legris Transair Aluminum Air Pipe', price: 'Ask Price', unit: 'Meter', moq: 'As per requirement', brand: 'Parker Legris', description: 'Extensive range of Legris Transair Aluminum Air Pipe systems engineered for leak-free compressed air distribution.', specs: { Brand: 'Parker Legris', 'Unit Length': '6 m', 'Outer Diameter': '16.5 mm - 168 mm', Media: 'Compressed Air' } },
  { id: 9, category_id: 8, category_slug: 'valves', category_name: 'Industrial Valves', name: 'Metalwork Valves', subtitle: 'Metal Work Industrial Solenoid Valve', price: '₹ 2,500', unit: 'Piece', moq: 'As per requirement', brand: 'Metal Work', description: 'Specialized industrial Solenoid Valves offering reliable automatic flow control for gas and air.', specs: { Brand: 'Metal Work', Media: 'Gas, Air', 'Usage/Application': 'Industrial', 'Automation Grade': 'Automatic', 'Packaging Type': 'Box' } },
  { id: 10, category_id: 8, category_slug: 'valves', category_name: 'Industrial Valves', name: 'Thread Angle Seat Valve', subtitle: 'SS304 Pneumatic Angle Seat Valve', price: '₹ 6,540', unit: 'Piece', moq: '2 Pieces', brand: 'Metal Work', description: 'High-pressure stainless steel Thread Angle Seat Valve for neutral and aggressive liquids and gases.', specs: { Media: 'Air, Water, Fuel, Gases', Material: 'Stainless Steel (SS304)', 'Max Pressure': '16 Bar', 'Operating Pressure': '4 - 8 Bar', 'Valve Size': '15 mm - 100 mm (DN15-DN100)', 'Ambient Temp': '-10°C to +60°C' } },
];

class ProductModel {
  static async findAll({ category, search } = {}) {
    try {
      let query = `
        SELECT p.*, c.slug AS category_slug, c.name AS category_name
        FROM products p
        JOIN categories c ON p.category_id = c.id
        WHERE 1=1
      `;
      const params = [];
      if (category && category !== 'all') {
        query += ' AND c.slug = ?';
        params.push(category);
      }
      if (search) {
        query += ' AND (p.name LIKE ? OR p.description LIKE ? OR p.brand LIKE ?)';
        const like = `%${search}%`;
        params.push(like, like, like);
      }
      query += ' ORDER BY p.id ASC';
      const [rows] = await pool.query(query, params);
      return rows;
    } catch {
      let filtered = FALLBACK_PRODUCTS;
      if (category && category !== 'all') {
        filtered = filtered.filter((p) => p.category_slug === category);
      }
      if (search) {
        const q = search.toLowerCase();
        filtered = filtered.filter(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            p.description.toLowerCase().includes(q) ||
            p.brand.toLowerCase().includes(q)
        );
      }
      return filtered;
    }
  }
}

module.exports = ProductModel;
