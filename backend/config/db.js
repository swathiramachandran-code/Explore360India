const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/explore360_db', {
      serverSelectionTimeoutMS: 5000,
    });
    console.log(`[Explore360 DB] MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.warn(`[Explore360 DB Warning] Local MongoDB connection offline (${error.message}). Running in API fallback mode.`);
  }
};

module.exports = connectDB;
