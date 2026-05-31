-- =====================================================
-- Script SQL untuk membuat database dan tabel products
-- =====================================================

-- Membuat database baru
CREATE DATABASE IF NOT EXISTS product_db;

-- Memilih database yang akan digunakan
USE product_db;

-- =====================================================
-- Membuat tabel products
-- =====================================================
CREATE TABLE IF NOT EXISTS products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    price INT NOT NULL,
    stock INT NOT NULL,
    category VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- =====================================================
-- Menambahkan 10 data dummy (sample data)
-- =====================================================

-- Data 1: Laptop
INSERT INTO products (name, price, stock, category) VALUES
('Laptop ASUS ROG', 15000000, 25, 'Electronics');

-- Data 2: Smartphone
INSERT INTO products (name, price, stock, category) VALUES
('Samsung Galaxy S24', 12000000, 50, 'Electronics');

-- Data 3: Keyboard
INSERT INTO products (name, price, stock, category) VALUES
('Mechanical Keyboard RGB', 850000, 100, 'Accessories');

-- Data 4: Mouse
INSERT INTO products (name, price, stock, category) VALUES
('Wireless Mouse Logitech', 350000, 150, 'Accessories');

-- Data 5: Monitor
INSERT INTO products (name, price, stock, category) VALUES
('Monitor LG 27 inch 4K', 4500000, 30, 'Electronics');

-- Data 6: Headset
INSERT INTO products (name, price, stock, category) VALUES
('Headset Gaming HyperX', 1200000, 75, 'Accessories');

-- Data 7: Webcam
INSERT INTO products (name, price, stock, category) VALUES
('Webcam Logitech C920', 950000, 45, 'Accessories');

-- Data 8: Printer
INSERT INTO products (name, price, stock, category) VALUES
('Printer Epson L3150', 2800000, 20, 'Electronics');

-- Data 9: SSD
INSERT INTO products (name, price, stock, category) VALUES
('SSD Samsung 1TB', 1400000, 80, 'Storage');

-- Data 10: RAM
INSERT INTO products (name, price, stock, category) VALUES
('RAM DDR4 16GB Corsair', 750000, 60, 'Components');

-- =====================================================
-- Verifikasi data
-- =====================================================
SELECT * FROM products;