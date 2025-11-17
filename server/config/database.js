const mysql = require('mysql2/promise');
const bcrypt = require('bcryptjs');
require('dotenv').config();

// Create MySQL connection pool
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'scheduler_db',
  port: process.env.DB_PORT || 3306,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Test database connection
async function testConnection() {
  try {
    const connection = await pool.getConnection();
    console.log('✅ Database connected successfully!');
    connection.release();
    return true;
  } catch (error) {
    console.error('❌ Database connection failed:', error.message);
    return false;
  }
}

// Initialize database and create tables if they don't exist
async function initializeDatabase() {
  try {
    // Create database if it doesn't exist
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      port: process.env.DB_PORT || 3306
    });

    await connection.query(`CREATE DATABASE IF NOT EXISTS ${process.env.DB_NAME || 'scheduler_db'}`);
    await connection.end();

    // Create users table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        role ENUM('user', 'admin') DEFAULT 'user',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `);

    // Create events table
    await pool.query(`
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
        INDEX idx_status (status)
      )
    `);

    console.log('✅ Database tables created successfully!');
    
    // Create default admin user if it doesn't exist
    await createDefaultAdmin();
  } catch (error) {
    console.error('❌ Database initialization failed:', error.message);
  }
}

// Create default admin user
async function createDefaultAdmin() {
  try {
    const adminEmail = 'admin@gmail.com';
    const adminPassword = '111111';
    const adminName = 'Admin User';

    // Check if admin already exists
    const [existing] = await pool.query(
      'SELECT * FROM users WHERE email = ?',
      [adminEmail]
    );

    if (existing.length === 0) {
      // Hash password
      const hashedPassword = await bcrypt.hash(adminPassword, 10);
      
      // Insert admin user
      await pool.query(
        'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
        [adminName, adminEmail, hashedPassword, 'admin']
      );
      
      console.log('✅ Default admin user created!');
      console.log('   Email: admin@gmail.com');
      console.log('   Password: 111111');
    } else {
      // Update password if admin exists (in case password was changed)
      const hashedPassword = await bcrypt.hash(adminPassword, 10);
      await pool.query(
        'UPDATE users SET password = ?, role = ? WHERE email = ?',
        [hashedPassword, 'admin', adminEmail]
      );
      console.log('✅ Admin user password updated!');
    }
  } catch (error) {
    console.error('⚠️  Could not create default admin:', error.message);
  }
}

module.exports = {
  pool,
  testConnection,
  initializeDatabase
};

