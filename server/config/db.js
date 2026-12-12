// MongoDB connection (Mongoose).
// The credentials live only in server/.env as MONGO_URI — never hard-code them.
const mongoose = require('mongoose');

const connectDB = async () => {
  const uri = process.env.MONGO_URI;

  if (!uri) {
    console.error(
      'MONGO_URI is not set in server/.env — copy server/.env.example to server/.env and add your MongoDB Atlas connection string.'
    );
    process.exit(1);
  }

  try {
    const conn = await mongoose.connect(uri);
    console.log(`MongoDB connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`MongoDB connection error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
