const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
const connectDB = require('./config/db');
const { errorHandler } = require('./middleware/errorMiddleware');
const { globalSearch } = require('./controllers/placeController');

// Load env vars
dotenv.config();

// Connect Database
connectDB();

const app = express();

// Core Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Serve static frontend files from project root
app.use(express.static(path.join(__dirname, '..')));

// Serve static uploaded avatars
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Health Check
app.get('/api/v1/health', (req, res) => {
  res.status(200).json({
    success: true,
    status: 'OK',
    message: 'Explore360 India Backend API is operational',
    timestamp: new Date().toISOString(),
  });
});

// Live Search Route
app.get('/api/v1/search', globalSearch);

// Mount API Routes
app.use('/api/v1/auth', require('./routes/authRoutes'));
app.use('/api/v1/users', require('./routes/userRoutes'));
app.use('/api/v1/states', require('./routes/stateRoutes'));
app.use('/api/v1/districts', require('./routes/districtRoutes'));
app.use('/api/v1/places', require('./routes/placeRoutes'));
app.use('/api/v1/reviews', require('./routes/reviewRoutes'));
app.use('/api/v1/contact', require('./routes/contactRoutes'));
app.use('/api/v1/notifications', require('./routes/notificationRoutes'));
app.use('/api/v1/admin', require('./routes/adminRoutes'));

// 404 Route Handler
app.use('*', (req, res) => {
  res.status(404).json({ success: false, message: `Route not found: ${req.originalUrl}` });
});

// Error Middleware
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`=======================================================`);
  console.log(`🚀 Explore360 India Server running on port ${PORT}`);
  console.log(`📡 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`🔗 Base API URL: http://localhost:${PORT}/api/v1`);
  console.log(`=======================================================`);
});
