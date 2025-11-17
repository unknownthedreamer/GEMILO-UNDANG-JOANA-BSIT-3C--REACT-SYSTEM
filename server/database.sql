-- ============================================
-- Scheduler Database Setup Script for XAMPP
-- ============================================
-- Run this script in phpMyAdmin or MySQL command line
-- ============================================

-- Create database (if it doesn't exist)
CREATE DATABASE IF NOT EXISTS scheduler_db;

-- Use the database
USE scheduler_db;

-- ============================================
-- Users Table
-- ============================================
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role ENUM('user', 'admin') DEFAULT 'user',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_email (email),
    INDEX idx_role (role)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- Events Table
-- ============================================
CREATE TABLE IF NOT EXISTS events (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    event_name VARCHAR(255) NOT NULL,
    event_date DATE NOT NULL,
    event_time TIME NOT NULL,
    contact_info VARCHAR(255) NOT NULL,
    status ENUM('Pending', 'Approved', 'Declined', 'Cancelled') DEFAULT 'Pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_event_date (event_date),
    INDEX idx_status (status),
    INDEX idx_user_id (user_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- Optional: Insert Sample Admin User
-- ============================================
-- Password: admin123 (hashed with bcrypt)
-- You can use this to login: admin@example.com / admin123
-- Note: In production, always use the registration API to create users
-- This is just for testing purposes

-- ============================================
-- Verify Tables Created
-- ============================================
SHOW TABLES;

-- Show users table structure
DESCRIBE users;

-- Show events table structure
DESCRIBE events;

