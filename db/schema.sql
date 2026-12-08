-- Catalog schema for the same orders and products the app already shows.
-- The API does not read this file. It still keeps the catalog in memory.
--
-- Run this once on an empty MySQL 8 server. A second run fails because the
-- tables and seed rows already exist. This Workbench has no ER diagram:
-- inspect schema `dzen` in the Schemas list after the script has been applied.

CREATE DATABASE IF NOT EXISTS dzen
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE dzen;

CREATE TABLE orders (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  title VARCHAR(255) NOT NULL,
  ordered_at DATETIME NOT NULL,
  city VARCHAR(64) NULL,
  latitude DECIMAL(9, 6) NULL,
  longitude DECIMAL(9, 6) NULL,
  PRIMARY KEY (id)
) ENGINE=InnoDB;

CREATE TABLE products (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  order_id INT UNSIGNED NOT NULL,
  serial_number INT UNSIGNED NOT NULL,
  is_new TINYINT(1) NOT NULL,
  photo VARCHAR(255) NOT NULL,
  title VARCHAR(255) NOT NULL,
  type VARCHAR(64) NOT NULL,
  specification VARCHAR(255) NOT NULL,
  guarantee_start DATETIME NOT NULL,
  guarantee_end DATETIME NOT NULL,
  recorded_at DATETIME NOT NULL,
  PRIMARY KEY (id),
  KEY products_order_id (order_id),
  CONSTRAINT products_order_fk
    FOREIGN KEY (order_id) REFERENCES orders (id)
    ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE product_prices (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  product_id INT UNSIGNED NOT NULL,
  value DECIMAL(12, 2) NOT NULL,
  symbol CHAR(3) NOT NULL,
  is_default TINYINT(1) NOT NULL,
  PRIMARY KEY (id),
  UNIQUE KEY product_prices_product_symbol (product_id, symbol),
  CONSTRAINT product_prices_product_fk
    FOREIGN KEY (product_id) REFERENCES products (id)
    ON DELETE CASCADE
) ENGINE=InnoDB;

INSERT INTO orders (id, title, ordered_at, city, latitude, longitude) VALUES
  (1, 'Order 1', '2017-06-29 12:09:33', 'kyiv', 50.450100, 30.523400),
  (2, 'Order 2', '2017-06-29 12:09:33', 'lviv', 49.839700, 24.029700),
  (3, 'Order 3', '2017-06-29 12:09:33', 'odesa', 46.482500, 30.723300);

INSERT INTO products (
  id, order_id, serial_number, is_new, photo, title, type, specification,
  guarantee_start, guarantee_end, recorded_at
) VALUES
  (1, 1, 1234, 1, 'pathToFile.jpg', 'Product 1', 'Monitors', 'Specification 1', '2017-06-29 12:09:33', '2017-06-29 12:09:33', '2017-06-29 12:09:33'),
  (2, 2, 1234, 1, 'pathToFile.jpg', 'Product 1', 'Monitors', 'Specification 1', '2017-06-29 12:09:33', '2017-06-29 12:09:33', '2017-06-29 12:09:33'),
  (3, 1, 1235, 1, 'pathToFile.jpg', 'Gigabyte Technology X58-USB3 (Socket 1366) 6 X58-USB3', 'Monitors', 'Specification 1', '2017-06-29 12:09:33', '2017-06-29 12:09:33', '2017-06-29 12:09:33'),
  (4, 1, 1236, 1, 'pathToFile.jpg', 'Gigabyte Technology X58-USB3 (Socket 1366) 6 X58-USB3', 'Monitors', 'Specification 1', '2017-06-29 12:09:33', '2017-06-29 12:09:33', '2017-06-29 12:09:33'),
  (5, 2, 1237, 0, 'pathToFile.jpg', 'Dell UltraSharp U2412M', 'Monitors', 'Specification 2', '2017-06-29 12:09:33', '2017-06-29 12:09:33', '2017-06-29 12:09:33'),
  (6, 3, 1238, 1, 'pathToFile.jpg', 'Lenovo ThinkPad T14', 'Laptops', 'Specification 3', '2017-06-29 12:09:33', '2017-06-29 12:09:33', '2017-06-29 12:09:33');

INSERT INTO product_prices (product_id, value, symbol, is_default) VALUES
  (1, 100.00, 'USD', 0),
  (1, 2600.00, 'UAH', 1),
  (2, 100.00, 'USD', 0),
  (2, 2600.00, 'UAH', 1),
  (3, 100.00, 'USD', 0),
  (3, 2600.00, 'UAH', 1),
  (4, 100.00, 'USD', 0),
  (4, 2600.00, 'UAH', 1),
  (5, 150.00, 'USD', 0),
  (5, 3900.00, 'UAH', 1),
  (6, 500.00, 'USD', 0),
  (6, 13000.00, 'UAH', 1);
