-- ============================================
-- Insert Admin Account SQL
-- ============================================
-- Run this in phpMyAdmin SQL tab
-- Make sure scheduler_db database exists first
-- ============================================

USE scheduler_db;

-- Insert Admin Account
-- Email: admin@gmail.com
-- Password: 111111 (hashed with bcrypt)
-- Role: admin

INSERT INTO users (name, email, password, role) 
VALUES (
    'Admin User',
    'admin@gmail.com',
    '$2a$10$fZsN5Xd/jNGlOUSksuGEV.Vvv.jSgNCEj00djqepEoTPlaBymhJL.',
    'admin'
)
ON DUPLICATE KEY UPDATE 
    password = '$2a$10$fZsN5Xd/jNGlOUSksuGEV.Vvv.jSgNCEj00djqepEoTPlaBymhJL.',
    role = 'admin',
    name = 'Admin User';

-- Verify the admin was created
SELECT id, name, email, role, created_at FROM users WHERE email = 'admin@gmail.com';

