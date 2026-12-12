// FixFlow backend entry point.
// Run with:  npm start        (production-style, plain node)
//            npm run dev      (development, nodemon auto-restart)
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const connectDB = require('./config/db');
const complaintRoutes = require('./routes/complaintRoutes');
const {
  notFound,
  errorHandler,
} = require('./middleware/errorMiddleware');

const app = express();

// --- Middleware ---
app.use(express.json());
app.use(
  cors({
    // React + Vite dev server origin (override with CLIENT_URL in .env)
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
  })
);

// --- Health check ---
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'FixFlow API is running',
    uptime: process.uptime(),
  });
});

// --- API routes ---
app.use('/api/complaints', complaintRoutes);

// --- 404 + central error handling (must stay last) ---
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

// Connect to MongoDB first, then start listening.
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`FixFlow server running on port ${PORT}`);
  });
});
