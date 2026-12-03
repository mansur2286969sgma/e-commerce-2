const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/ecommerce');
    console.log(`[MongoDB Connected]: ${conn.connection.host}/${conn.connection.name}`);
  } catch (error) {
    console.error(`[MongoDB Connection Error]: ${error.message}`);
    console.log('Ensure MongoDB service is running locally on port 27017 or provide a valid MONGODB_URI in .env');
    // We do not immediately exit process in dev so API documentation/static files can still be previewed
  }
};

module.exports = connectDB;
