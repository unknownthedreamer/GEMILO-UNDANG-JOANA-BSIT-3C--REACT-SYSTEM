const express = require('express');
const cors = require('cors');
require('dotenv').config();

const { testConnection, initializeDatabase } = require('./config/database');
const userRoutes = require('./routes/userRoutes');
const eventRoutes = require('./routes/eventRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/users', userRoutes);
app.use('/api/events', eventRoutes);

// Debug: Log registered routes
console.log('📋 Registered routes:');
console.log('   - /api/users/*');
console.log('   - /api/events/*');

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    success: true, 
    message: 'Server is running',
    timestamp: new Date().toISOString()
  });
});

// Initialize database and start server
async function startServer() {
  try {
    console.log('🔄 Starting server...');
    console.log('🔄 Testing database connection...');
    
    // Test database connection
    const connected = await testConnection();
    
    if (connected) {
      console.log('🔄 Initializing database...');
      // Initialize database tables
      await initializeDatabase();
      
      // Start server
      app.listen(PORT, '0.0.0.0', () => {
        console.log('\n═══════════════════════════════════════════════');
        console.log('✅ SERVER IS RUNNING!');
        console.log('═══════════════════════════════════════════════');
        console.log(`🚀 Server: http://localhost:${PORT}`);
        console.log(`📊 Database: ${process.env.DB_NAME || 'scheduler_db'}`);
        console.log(`🔗 API: http://localhost:${PORT}/api`);
        console.log(`💚 Health: http://localhost:${PORT}/api/health`);
        console.log('═══════════════════════════════════════════════\n');
        console.log('✅ Server is ready! You can now login.\n');
      });
    } else {
      console.error('\n❌ Failed to connect to database!');
      console.error('\n📝 SOLUTION:');
      console.error('   1. Open XAMPP Control Panel');
      console.error('   2. Click "Start" next to MySQL');
      console.error('   3. Wait for green "Running" status');
      console.error('   4. Run "npm start" again\n');
      console.error('💡 Or test without database: node test-server.js\n');
      process.exit(1);
    }
  } catch (error) {
    console.error('\n❌ Server startup error:', error.message);
    console.error('\n📝 Check:');
    console.error('   1. XAMPP MySQL is running');
    console.error('   2. .env file exists in server folder');
    console.error('   3. Database credentials are correct\n');
    process.exit(1);
  }
}

startServer();

