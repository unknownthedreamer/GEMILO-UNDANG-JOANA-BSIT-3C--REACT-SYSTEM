const bcrypt = require('bcryptjs');
const mysql = require('mysql2/promise');
require('dotenv').config();

async function verifyAdmin() {
  try {
    // Create connection
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      database: process.env.DB_NAME || 'scheduler_db',
      port: process.env.DB_PORT || 3306
    });

    console.log('🔗 Connected to database...\n');

    const adminEmail = 'admin@gmail.com';
    const adminPassword = '111111';

    // Check if admin exists
    const [users] = await connection.query(
      'SELECT * FROM users WHERE email = ?',
      [adminEmail]
    );

    if (users.length === 0) {
      console.log('❌ Admin account NOT FOUND!');
      console.log('📝 Creating admin account...\n');
      
      // Create admin
      const hashedPassword = await bcrypt.hash(adminPassword, 10);
      await connection.query(
        'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
        ['Admin User', adminEmail, hashedPassword, 'admin']
      );
      
      console.log('✅ Admin account created successfully!\n');
    } else {
      const admin = users[0];
      console.log('✅ Admin account found!');
      console.log('   ID:', admin.id);
      console.log('   Email:', admin.email);
      console.log('   Role:', admin.role);
      console.log('   Name:', admin.name);
      
      // Test password
      const isPasswordValid = await bcrypt.compare(adminPassword, admin.password);
      
      if (isPasswordValid) {
        console.log('✅ Password is correct!\n');
      } else {
        console.log('⚠️  Password does NOT match!');
        console.log('📝 Updating password...\n');
        
        // Update password
        const hashedPassword = await bcrypt.hash(adminPassword, 10);
        await connection.query(
          'UPDATE users SET password = ?, role = ? WHERE email = ?',
          [hashedPassword, 'admin', adminEmail]
        );
        
        console.log('✅ Password updated successfully!\n');
      }
      
      // Verify role
      if (admin.role !== 'admin') {
        console.log('⚠️  Role is not "admin"!');
        console.log('📝 Updating role...\n');
        
        await connection.query(
          'UPDATE users SET role = ? WHERE email = ?',
          ['admin', adminEmail]
        );
        
        console.log('✅ Role updated to "admin"!\n');
      }
    }

    console.log('📋 Admin Login Credentials:');
    console.log('   Email: admin@gmail.com');
    console.log('   Password: 111111');
    console.log('   Role: admin\n');

    await connection.end();
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    console.log('\n💡 Make sure:');
    console.log('   1. XAMPP MySQL is running');
    console.log('   2. Database "scheduler_db" exists');
    console.log('   3. .env file has correct database credentials');
    process.exit(1);
  }
}

verifyAdmin();

