CREATE DATABASE IF NOT EXISTS dr_enterprises;
USE dr_enterprises;

CREATE TABLE IF NOT EXISTS categories (
  id INT AUTO_INCREMENT PRIMARY KEY,
  slug VARCHAR(100) NOT NULL UNIQUE,
  name VARCHAR(150) NOT NULL,
  description TEXT
);

CREATE TABLE IF NOT EXISTS products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  category_id INT NOT NULL,
  name VARCHAR(200) NOT NULL,
  subtitle VARCHAR(200),
  price VARCHAR(80) NOT NULL,
  unit VARCHAR(50),
  moq VARCHAR(80),
  brand VARCHAR(100),
  description TEXT,
  specs JSON,
  image_url VARCHAR(500),
  FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS inquiries (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  company VARCHAR(150),
  phone VARCHAR(40) NOT NULL,
  email VARCHAR(150),
  product_name VARCHAR(200),
  quantity VARCHAR(80),
  message TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Seed Categories
INSERT INTO categories (slug, name, description) VALUES
('pneumatic-fitting', 'Pneumatic Fitting', 'Authorized Wholesale Dealer of Metalwork Pneumatic Fitting and Legris Pneumatic Push Male Connector Fitting.'),
('frl-unit', 'FRL Unit', 'Authorized Wholesale Dealer of industrial FRL Units & Pressure Switches.'),
('polyurethane-pipe', 'Polyurethane Pipe', 'High-precision Legris Polyurethane Pipes for pneumatic fitting applications.'),
('pneumatic-cylinder', 'Pneumatic Cylinder', 'Stainless steel Pneumatic Air Cylinders & Rodless Cylinders.'),
('oil-free-air-compressors', 'Oil Free Air Compressors', '100% oil-free water-cooled reciprocating high-pressure air compressors.'),
('legris-pneumatic-blow-gun', 'Pneumatic Blow Gun', 'Durable Legris Pneumatic Plastic Air Blow Guns for industrial cleaning.'),
('air-pipe', 'Air Pipe', 'Parker Legris Transair Aluminum Compressed Air Piping Systems.'),
('valves', 'Industrial Valves', 'Metalwork Solenoid Valves and Thread Angle Seat Valves.')
ON DUPLICATE KEY UPDATE name = VALUES(name);

-- Seed Products
INSERT INTO products (category_id, name, subtitle, price, unit, moq, brand, description, specs) VALUES
(1, 'Metalwork Pneumatic Fitting', 'Legris Metalwork Pneumatic Fitting', '₹ 60', 'Piece', 'As per requirement', 'Legris', 'We are a leading entity, occupied in presenting a wide range of Legris SS Tee Pneumatic Fitting. Available at reasonable prices with strict quality inspection.', '{"Material": "Stainless Steel / Plastic", "Brand": "Legris", "Usage": "Pneumatic Fitting", "Media": "Air", "Corrosion Resistant": "Yes"}'),
(1, 'Legris Pneumatic Push Male Connector Fitting', 'Push-to-Connect Male Fitting', '₹ 60', 'Piece', 'As per requirement', 'Legris', 'Leading provider of Legris Pneumatic Push Male Connector Fitting, known for longer life, durability, and nominal cost.', '{"Material": "Stainless Steel / Plastic", "Brand": "Legris", "Usage": "Pneumatic Fitting", "Media": "Air", "Corrosion Resistant": "Yes"}'),
(2, 'FRL Units & Pressure Switches', 'Industrial Filter Regulator Lubricator', '₹ 2,500', 'Unit', '10 Units', 'Industrial Standard', 'Authorized wholesale dealer of industrial-grade FRL Units & Pressure Switches designed for reliable compressed air preparation.', '{"Usage/Application": "Industrial", "Category": "Air Preparation", "Availability": "In Stock"}'),
(3, 'Legris Polyurethane Pipe', 'For Pneumatic Fitting', '₹ 32', 'Meter', '100 Meters', 'Legris', 'High-demand Legris Polyurethane Pipe, manufactured in varied patterns for superior flexibility and pneumatic performance.', '{"Brand": "Legris", "Usage/Application": "Pneumatic Fitting", "Pack Type": "Box", "Hollow Sections": "Circular"}'),
(4, 'Pneumatic Air Cylinder & Rodless Cylinders', 'Metal Single Acting Pneumatic Air Cylinder', 'Ask Price', 'Piece', 'As per requirement', 'Metal Work / Legris', 'First-class range of Metal Single Acting Pneumatic Air Cylinders and Rodless Cylinders offered at competitive wholesale rates.', '{"Material": "Stainless Steel", "Media": "Air", "Corrosion Resistant": "Yes"}'),
(5, 'Oil Free High Pressure Compressor', 'Reciprocating Oil Free High Pressure Compressor (IAH Series)', 'Ask Price', 'Unit', '1 Unit', 'Indo-Air Compressor', 'INDO-AIR IAH series 100% oil-free water-cooled reciprocating compressors for PET bottles, pharmaceuticals, food, and turbine pressurizing. Features sound-insulated canopy, star-delta electric panel, and Indo Numeric Control touch-screen MMI.', '{"Horse Power": "40 HP", "Brand": "Indo-Air Compressor", "Lubrication Style": "Oil Free", "Max Flow Rate": "51 - 120 cfm", "Technology": "Reciprocating"}'),
(6, 'Legris Pneumatic Plastic Air Blow Gun', 'Industrial Air Blow Gun', '₹ 250', 'Piece', 'As per requirement', 'Legris', 'Broadly employed in the industry for their durable nature and ergonomic handling.', '{"Body Material": "Plastic", "Packaging Type": "Box", "Media": "Air"}'),
(7, 'Compressed Air Piping System', 'Parker Legris Transair Aluminum Air Pipe', 'Ask Price', 'Meter', 'As per requirement', 'Parker Legris', 'Extensive range of Legris Transair Aluminum Air Pipe systems engineered for leak-free compressed air distribution.', '{"Brand": "Parker Legris", "Unit Length": "6 m", "Outer Diameter": "16.5 mm - 168 mm", "Media": "Compressed Air"}'),
(8, 'Metalwork Valves', 'Metal Work Industrial Solenoid Valve', '₹ 2,500', 'Piece', 'As per requirement', 'Metal Work', 'Specialized industrial Solenoid Valves offering reliable automatic flow control for gas and air.', '{"Brand": "Metal Work", "Media": "Gas, Air", "Usage/Application": "Industrial", "Automation Grade": "Automatic", "Packaging Type": "Box"}'),
(8, 'Thread Angle Seat Valve', 'SS304 Pneumatic Angle Seat Valve', '₹ 6,540', 'Piece', '2 Pieces', 'Metal Work', 'High-pressure stainless steel Thread Angle Seat Valve for neutral and aggressive liquids and gases.', '{"Media": "Air, Water, Fuel, Gases", "Material": "Stainless Steel (SS304)", "Max Pressure": "16 Bar", "Operating Pressure": "4 - 8 Bar", "Valve Size": "15 mm - 100 mm (DN15-DN100)", "Ambient Temp": "-10°C to +60°C"}');
