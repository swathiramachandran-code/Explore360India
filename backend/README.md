# Explore360 India - Backend REST API Service

Production-ready, scalable **Node.js, Express, and MongoDB** backend service for the **Explore360 India** tourism platform.

---

## 🌟 Key Features

1. **Passwordless OTP Authentication**:
   - Phone and Email OTP authentication (`POST /api/v1/auth/send-otp` & `POST /api/v1/auth/verify-otp`).
   - Secure JWT token-based session management.
2. **Tourist Platform Management**:
   - Full CRUD APIs for **States**, **Districts**, and **Tourist Places**.
   - Live multi-field search across states, districts, and places (`GET /api/v1/search?q=`).
   - Terrain category filtering (`mountains`, `islands`, `deserts`, `plains`, `river banks`).
3. **User Profile & Personalization**:
   - User profile management & photo upload (Multer).
   - Favorites / Liked places persistence per user.
   - Recently viewed places tracking.
4. **Interactive Community & Admin Features**:
   - Ratings & reviews API for tourist destinations (`POST /api/v1/reviews`).
   - User complaints and feedback tracking (`POST /api/v1/contact`).
   - Admin stats overview & user management endpoints.
5. **Zero Frontend Disruption**:
   - Placed entirely inside the `/backend` directory without touching any existing frontend HTML, CSS, JavaScript, or UI files.

---

## 🚀 Quick Setup Instructions

### 1. Prerequisites
- **Node.js**: v16+
- **MongoDB**: Local MongoDB instance running on `mongodb://127.0.0.1:27017` OR MongoDB Atlas connection string.

### 2. Installation
Navigate into the `/backend` directory:
```bash
cd backend
npm install
```

### 3. Environment Variables
Check `.env` file (created automatically):
```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://127.0.0.1:27017/explore360_db
JWT_SECRET=explore360_super_secret_jwt_key_2026_vibrantsunset
JWT_EXPIRE=30d
```

### 4. Seed Database
Run the seed script to automatically populate MongoDB from the frontend `data.js` database:
```bash
npm run seed
```

### 5. Start Backend Server
```bash
# Production mode
npm start

# Development mode with Nodemon
npm run dev
```

The API will be live at: **`http://localhost:5000/api/v1`**
Health check endpoint: **`http://localhost:5000/api/v1/health`**
