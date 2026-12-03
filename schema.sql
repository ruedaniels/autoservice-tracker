-- Vehicles saved in My Garage
CREATE TABLE vehicles (
  id SERIAL PRIMARY KEY,
  nickname VARCHAR(100),
  make VARCHAR(100) NOT NULL,
  model VARCHAR(100) NOT NULL,
  year INTEGER NOT NULL,
  vin VARCHAR(17),
  engine VARCHAR(100),
  current_mileage INTEGER NOT NULL,
  last_oil_change_mileage INTEGER NOT NULL
);

-- Maintenance, repairs and modifications for each vehicle
CREATE TABLE service_records (
  id SERIAL PRIMARY KEY,
  vehicle_id INTEGER NOT NULL REFERENCES vehicles(id) ON DELETE CASCADE,
  type VARCHAR(20) NOT NULL,
  description TEXT NOT NULL,
  service_date DATE NOT NULL,
  mileage INTEGER NOT NULL,
  cost NUMERIC(10, 2) NOT NULL
);

-- Sample vehicles
INSERT INTO vehicles (nickname, make, model, year, vin, engine, current_mileage, last_oil_change_mileage) VALUES
  ('Strawberry Turbo', 'Honda', 'Civic', 2018, '', '1.5L 4-cylinder', 64800, 60500),
  ('Gumdrop GT', 'Hyundai', 'Elantra GT', 2015, '', '2.0L 4-cylinder', 96400, 91200),
  ('Candy Kart', 'Subaru', 'Crosstrek', 2020, '', '2.0L 4-cylinder', 41300, 37800);

-- Sample service records
INSERT INTO service_records (vehicle_id, type, description, service_date, mileage, cost) VALUES
  (1, 'maintenance', 'Oil change', '2026-06-15', 60500, 55.00),
  (2, 'repair', 'Replaced battery', '2026-08-10', 95000, 180.00),
  (3, 'modification', 'Added roof rack', '2026-09-05', 40000, 250.00);