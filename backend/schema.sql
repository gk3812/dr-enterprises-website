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
('pneumatic-fitting', 'Pneumatic Fitting', 'Metalwork & Legris push-in fittings, brass series R/RL, stainless steel, and quick-release couplings.'),
('frl-unit', 'FRL Unit', 'Metalwork SYNTESI, SKILLAIR, NEW DEAL, ONE series FRL units, precision regulators & pressure switches.'),
('polyurethane-pipe', 'Polyurethane Pipe', 'High-precision Legris & AIRPipe LP Polyurethane tubing for pneumatic applications.'),
('pneumatic-cylinder', 'Pneumatic Cylinder', 'Metalwork ISO 15552, ISO 6432, Compact CMPC, Rodless, Grippers & Electrical Actuators.'),
('oil-free-air-compressors', 'Oil Free Air Compressors', '100% oil-free water-cooled reciprocating high-pressure air compressors.'),
('legris-pneumatic-blow-gun', 'Pneumatic Blow Gun', 'Durable Legris & AIRPipe LP Pneumatic Air Blow Guns and hose reels.'),
('air-pipe', 'Air Pipe', 'AIRpipe Aluminium Pipeline Network System, Parker Legris Transair & Aqua-Pipe.'),
('valves', 'Industrial Valves', 'Metalwork Series 70, NAMUR, EB 80 Valve Islands, Solenoid & Thread Angle Seat Valves.'),
('pneumatic-kits', 'Pneumatic Motion Kits', 'Pre-engineered Metalwork Kit Pneumatic Motion (PMC & PMR) assemblies.')
ON DUPLICATE KEY UPDATE name = VALUES(name);

-- Seed Products (Original D.R Enterprises + Metalwork.in + Airpipe.in)
INSERT INTO products (category_id, name, subtitle, price, unit, moq, brand, description, specs) VALUES
(1, 'Metalwork Pneumatic Fitting', 'Legris Metalwork Pneumatic Fitting', '₹ 60', 'Piece', 'As per requirement', 'Legris', 'We are a leading entity, occupied in presenting a wide range of Legris SS Tee Pneumatic Fitting. Available at reasonable prices with strict quality inspection.', '{"Material": "Stainless Steel / Plastic", "Brand": "Legris", "Usage": "Pneumatic Fitting", "Media": "Air", "Corrosion Resistant": "Yes"}'),
(1, 'Legris Pneumatic Push Male Connector Fitting', 'Push-to-Connect Male Fitting', '₹ 60', 'Piece', 'As per requirement', 'Legris', 'Leading provider of Legris Pneumatic Push Male Connector Fitting, known for longer life, durability, and nominal cost.', '{"Material": "Stainless Steel / Plastic", "Brand": "Legris", "Usage": "Pneumatic Fitting", "Media": "Air", "Corrosion Resistant": "Yes"}'),
(1, 'Metal Work Brass Push-In Fittings (Series R / RL)', 'Automatic Push-In Fittings (mm & inch)', 'Ask Price', 'Piece', 'As per requirement', 'Metal Work', 'Nickel-plated brass automatic push-in fittings for metric and BSP/NPT threads, engineered for vacuum to high-pressure pneumatic circuits.', '{"Body Material": "Brass", "Max Pressure": "16 Bar", "Min Pressure": "-0.99 Bar (Vacuum)", "Temperature": "-20°C to +80°C", "Series": "R1-R18 / RL40-RL57"}'),
(1, 'Metal Work Line on Line Modular Components', 'Inline Flow Regulators, Check & Shut-Off Valves', 'Ask Price', 'Piece', 'As per requirement', 'Metal Work', 'Inline push-in modular pneumatic components including RFL L microregulators, VSR L quick-exhaust valves, VNR L non-return valves, and PRS L pressure switches.', '{"Mounting": "Inline Push-In", "Series": "Line on Line", "Media": "Compressed Air", "Options": "Flow, Stop, Check, Gauge"}'),
(1, 'Metal Work Quick-Release Couplings (IAC / ICS)', 'Industrial Pneumatic Couplings', 'Ask Price', 'Piece', 'As per requirement', 'Metal Work', 'Heavy-duty quick-release couplings Series IAC and Series ICS for rapid, leak-free pneumatic tool and line connections.', '{"Series": "IAC / ICS", "Brand": "Metal Work", "Media": "Compressed Air"}'),
(2, 'FRL Units & Pressure Switches', 'Industrial Filter Regulator Lubricator', '₹ 2,500', 'Unit', '10 Units', 'Industrial Standard', 'Authorized wholesale dealer of industrial-grade FRL Units & Pressure Switches designed for reliable compressed air preparation.', '{"Usage/Application": "Industrial", "Category": "Air Preparation", "Availability": "In Stock"}'),
(2, 'Metal Work SYNTESI & SKILLAIR FRL Units', 'Modular Air Treatment & Filtration', 'Ask Price', 'Unit', 'As per requirement', 'Metal Work', 'Modular technopolymer (SYNTESI) and heavy-duty (SKILLAIR 100/200/300/400) air treatment units including 5µm filters, regulators, lubricators, and driers.', '{"Flow Rate": "2,000 l/min (Skillair 100)", "Filtration": "5 µm", "Max Pressure": "15 Bar", "Temperature": "-10°C to +50°C", "Port": "1/4 inch G"}'),
(2, 'Metal Work NEW DEAL & ONE Series FRL', 'Heavy-Duty Metal Body & All-in-One FRL', 'Ask Price', 'Unit', 'As per requirement', 'Metal Work', 'Heavy-duty metal-body NEW DEAL series and integrated ONE series all-in-one air treatment units with automatic condensation drains.', '{"Series": "NEW DEAL / ONE", "Body": "Metal / Integrated", "Media": "Compressed Air"}'),
(2, 'Metal Work Precision Regulators (GS / REGTRONIC)', 'Proportional & High-Exhaust Pressure Control', 'Ask Price', 'Unit', 'As per requirement', 'Metal Work', 'Precision pressure regulators (GS series) and IO-Link proportional electronic regulators (REGTRONIC / SYNTRONIC) with flow and pressure sensors.', '{"Control": "Proportional / IO-Link", "Series": "GS / REGTRONIC / SYNTRONIC", "Media": "Compressed Air"}'),
(3, 'Legris Polyurethane Pipe', 'For Pneumatic Fitting', '₹ 32', 'Meter', '100 Meters', 'Legris', 'High-demand Legris Polyurethane Pipe, manufactured in varied patterns for superior flexibility and pneumatic performance.', '{"Brand": "Legris", "Usage/Application": "Pneumatic Fitting", "Pack Type": "Box", "Hollow Sections": "Circular"}'),
(4, 'Pneumatic Air Cylinder & Rodless Cylinders', 'Metal Single Acting Pneumatic Air Cylinder', 'Ask Price', 'Piece', 'As per requirement', 'Metal Work / Legris', 'First-class range of Metal Single Acting Pneumatic Air Cylinders and Rodless Cylinders offered at competitive wholesale rates.', '{"Material": "Stainless Steel", "Media": "Air", "Corrosion Resistant": "Yes"}'),
(4, 'Metal Work ISO 15552 & ISO 6432 Cylinders', 'Standard, Compact CMPC & Stainless Steel Cylinders', 'Ask Price', 'Piece', 'As per requirement', 'Metal Work', 'Pneumatic linear cylinders conforming to ISO 15552 (Ø32–320mm) and ISO 6432 mini-cylinders, plus CMPC compact, RNDC round, and PU/Magnetic Slide rodless cylinders.', '{"Bore Diameter": "32 - 125 mm (up to 320 mm)", "Stroke": "1 - 2,800 mm", "Action": "Single / Double Acting", "Seals": "NBR, FKM/FPM, PU"}'),
(4, 'Metal Work Handling, Grippers & Electrical Actuators', 'ELEKTRO ISO 15552, V-Lock & Rotary Actuators', 'Ask Price', 'Unit', 'As per requirement', 'Metal Work', 'Pneumatic grippers, rotary actuators, V-Lock modular assembly units, BRK hydraulic brakes, and ELEKTRO electric linear axes with motors & drivers.', '{"Series": "ELEKTRO / V-Lock / BRK", "Type": "Electric & Pneumatic Handling", "Bore": "Ø32 - Ø100 (Elektro)"}'),
(5, 'Oil Free High Pressure Compressor', 'Reciprocating Oil Free High Pressure Compressor (IAH Series)', 'Ask Price', 'Unit', '1 Unit', 'Indo-Air Compressor', 'INDO-AIR IAH series 100% oil-free water-cooled reciprocating compressors for PET bottles, pharmaceuticals, food, and turbine pressurizing. Features sound-insulated canopy, star-delta electric panel, and Indo Numeric Control touch-screen MMI.', '{"Horse Power": "40 HP", "Brand": "Indo-Air Compressor", "Lubrication Style": "Oil Free", "Max Flow Rate": "51 - 120 cfm", "Technology": "Reciprocating"}'),
(6, 'Legris Pneumatic Plastic Air Blow Gun', 'Industrial Air Blow Gun', '₹ 250', 'Piece', 'As per requirement', 'Legris', 'Broadly employed in the industry for their durable nature and ergonomic handling.', '{"Body Material": "Plastic", "Packaging Type": "Box", "Media": "Air"}'),
(6, 'AIRPipe LP Point-of-Use Accessories', 'Blow Guns, Braided Hoses, Hose Reels & Couplers', 'Ask Price', 'Piece', 'As per requirement', 'AIRpipe', 'Low-pressure point-of-use compressed air accessories including PU tubes, air blow guns, quick-release couplers, braided air hoses, and hose reels.', '{"Media": "Compressed Air", "Max Pressure": "15 Bar", "Max Temp": "70°C"}'),
(7, 'Compressed Air Piping System', 'Parker Legris Transair Aluminum Air Pipe', 'Ask Price', 'Meter', 'As per requirement', 'Parker Legris', 'Extensive range of Legris Transair Aluminum Air Pipe systems engineered for leak-free compressed air distribution.', '{"Brand": "Parker Legris", "Unit Length": "6 m", "Outer Diameter": "16.5 mm - 168 mm", "Media": "Compressed Air"}'),
(7, 'AIRpipe Aluminium Pipeline Network System', 'Patented Quick-Connect Seamless Aluminium Piping', 'Ask Price', 'Meter', 'As per requirement', 'AIRpipe', 'Patented quick-connect seamless aluminum alloy piping for compressed air, vacuum, and inert gas. Low-friction inner surface reduces pressure drop; 10-year manufacturer warranty.', '{"Diameters (OD)": "20 mm (3/4\\") to 200 mm (8\\")", "Pipe Length": "3 m / 6 m", "Max Pressure": "15 Bar", "Vacuum": "0.13 Bar (abs)", "Temperature": "-20°C to +70°C", "Certifications": "CE, TUV, ISO"}'),
(7, 'Aqua-Pipe Structural Rehabilitation Liner', 'Trenchless Drinking Water Main Liner', 'Ask Price', 'Meter', 'As per requirement', 'AIRpipe / Sanexen', 'Structural trenchless rehabilitation liner for drinking water mains experiencing structural capacity loss or leakage without open-cut excavation.', '{"Media": "Potable / Drinking Water", "Standards": "NSF/ANSI 61, UL, WRAS (BS 6920)"}'),
(8, 'Metalwork Valves', 'Metal Work Industrial Solenoid Valve', '₹ 2,500', 'Piece', 'As per requirement', 'Metal Work', 'Specialized industrial Solenoid Valves offering reliable automatic flow control for gas and air.', '{"Brand": "Metal Work", "Media": "Gas, Air", "Usage/Application": "Industrial", "Automation Grade": "Automatic", "Packaging Type": "Box"}'),
(8, 'Thread Angle Seat Valve', 'SS304 Pneumatic Angle Seat Valve', '₹ 6,540', 'Piece', '2 Pieces', 'Metal Work', 'High-pressure stainless steel Thread Angle Seat Valve for neutral and aggressive liquids and gases.', '{"Media": "Air, Water, Fuel, Gases", "Material": "Stainless Steel (SS304)", "Max Pressure": "16 Bar", "Operating Pressure": "4 - 8 Bar", "Valve Size": "15 mm - 100 mm (DN15-DN100)", "Ambient Temp": "-10°C to +60°C"}'),
(8, 'Metal Work Directional Valves (Series 70 / NAMUR / MACH)', 'Pneumatic, Solenoid & Safety Valves', 'Ask Price', 'Piece', 'As per requirement', 'Metal Work', 'Comprehensive directional control valves including Series 70, NAMUR, MACH 11/16/18, ISO 5599/1, PLT-10, and SAFE AIR two-hand safety valves.', '{"Flow Rate": "450 Nl/min (Series 70 1/8\\")", "Pressure": "-0.99 to 10 Bar", "Temperature": "-10°C to +60°C", "Scheme": "3/2, 5/2, 5/3"}'),
(8, 'Metal Work EB 80 Valve Islands & Fieldbus', 'Modular Electro-Pneumatic Valve System', 'Ask Price', 'Unit', 'As per requirement', 'Metal Work', 'Modular fieldbus-ready electro-pneumatic valve islands (EB 80, MULTIMACH, HDM) with PROFIBUS-DP, IO-Link, and proportional pressure modules.', '{"System": "EB 80 / MULTIMACH", "Protocols": "PROFIBUS-DP / Fieldbus", "Brand": "Metal Work"}'),
(8, 'Metal Work EV-FLUID & RV-FLUID Process Valves', 'Multi-Fluid Solenoid & Actuated Valves', 'Ask Price', 'Piece', 'As per requirement', 'Metal Work', 'Process control solenoid (EV-FLUID) and pneumatically actuated (RV-FLUID) valves for water, steam, neutral gases, and multi-fluid industrial media.', '{"Series": "EV-FLUID / RV-FLUID", "Media": "Water, Steam, Neutral Gases", "Brand": "Metal Work"}'),
(9, 'Metal Work Kit Pneumatic Motion (PMC / PMR)', 'Pre-Engineered Ready-to-Install Motion Kits', 'Ask Price', 'Kit', '1 Kit', 'Metal Work', 'Configurable (PMC) and ready-to-install (PMR) pneumatic motion kits combining cylinders, valves, fittings, and tubing.', '{"Series": "PMC / PMR", "Brand": "Metal Work", "Type": "Complete Motion Kit"}');
