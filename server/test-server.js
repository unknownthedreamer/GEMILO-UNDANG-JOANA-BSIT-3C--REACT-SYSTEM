// Simple test server to verify it can start
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Test endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    success: true, 
    message: 'Test server is running!',
    timestamp: new Date().toISOString()
  });
});

// Start server
app.listen(PORT, () => {
  console.log('═══════════════════════════════════════════════');
  console.log('✅ TEST SERVER IS RUNNING!');
  console.log('═══════════════════════════════════════════════');
  console.log(`🚀 Server: http://localhost:${PORT}`);
  console.log(`🔗 Test: http://localhost:${PORT}/api/health`);
  console.log('═══════════════════════════════════════════════');
  console.log('\n⚠️  This is a TEST server (no database)');
  console.log('   If this works, your network/firewall is OK');
  console.log('   Now try: npm start (for full server)\n');
});

