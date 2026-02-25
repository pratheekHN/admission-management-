const mongoose = require('mongoose');
require('dotenv').config();

const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/admission-crm';
    
    console.log('🔄 Connecting to MongoDB...');
    console.log('Connection URI:', mongoURI.substring(0, 50) + '...');
    
    const conn = await mongoose.connect(mongoURI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 5000,
    });
    
    console.log('✅ MongoDB Connected Successfully!');
    console.log('   Host:', conn.connection.host);
    console.log('   Database:', conn.connection.name);
    return conn;
  } catch (error) {
    console.error('\n❌ Database Connection Error:', error.message);
    console.error('\n📋 TROUBLESHOOTING:');
    console.error('   1. If using Local MongoDB:');
    console.error('      - Ensure MongoDB service is running');
    console.error('      - Windows: Services panel → look for "MongoDB"');
    console.error('      - Or run: mongod');
    console.error('\n   2. If using MongoDB Atlas (Recommended):');
    console.error('      - Visit: https://www.mongodb.com/cloud/atlas');
    console.error('      - Create free account');
    console.error('      - Create cluster');
    console.error('      - Get connection string');
    console.error('      - Update .env file with MONGODB_URI');
    console.error('      - Run: npm run seed');
    process.exit(1);
  }
};

module.exports = connectDB;
