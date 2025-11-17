const bcrypt = require('bcryptjs');
const mysql = require('mysql2/promise');
require('dotenv').config();

async function createAdminUser() {
  try {
    // Create connection
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      database: process.env.DB_NAME || 'scheduler_db',
      port: process.env.DB_PORT || 3306
    });

    console.log('🔗 Connected to database...');

    // Admin credentials
    const adminEmail = 'admin@gmail.com';
    const adminPassword = '111111';
    const adminName = 'Admin User';

    // Hash password
    const hashedPassword = await bcrypt.hash(adminPassword, 10);
    console.log('🔐 Password hashed successfully');

    // Check if admin already exists
    const [existing] = await connection.query(
      'SELECT * FROM users WHERE email = ?',
      [adminEmail]
    );

    if (existing.length > 0) {
      console.log('⚠️  Admin user already exists. Updating password...');
      // Update existing admin
      await connection.query(
        'UPDATE users SET password = ?, role = ?, name = ? WHERE email = ?',
        [hashedPassword, 'admin', adminName, adminEmail]
      );
      console.log('✅ Admin user updated successfully!');
    } else {
      // Insert new admin
      await connection.query(
        'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
        [adminName, adminEmail, hashedPassword, 'admin']
      );
      console.log('✅ Admin user created successfully!');
    }

    console.log('\n📋 Admin Account Details:');
    console.log('   Email: admin@gmail.com');
    console.log('   Password: 111111');
    console.log('   Role: admin');
    console.log('\n✨ You can now login with these credentials!');

    await connection.end();
    process.exit(0);
  } catch (error) {
    console.error('❌ Error creating admin user:', error.message);
    process.exit(1);
  }
}

createAdminUser();

