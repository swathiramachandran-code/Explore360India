# Explore360 India - Complete REST API Reference Guide

Base URL: `http://localhost:5000/api/v1`

---

## 🔐 1. Authentication Endpoints (`/api/v1/auth`)

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `POST` | `/auth/send-otp` | Public | Send 6-digit OTP to Email or Phone |
| `POST` | `/auth/verify-otp` | Public | Verify OTP & receive JWT token + user profile |
| `GET` | `/auth/me` | Private | Get active user session details |

### Request Sample: Send OTP
```json
POST /api/v1/auth/send-otp
{
  "contact": "user@example.com",
  "fullName": "Traveler Name"
}
```

### Request Sample: Verify OTP
```json
POST /api/v1/auth/verify-otp
{
  "contact": "user@example.com",
  "otp": "123456"
}
```

---

## 👤 2. User Profile & Favorites Endpoints (`/api/v1/users`)

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/users/profile` | Private | Get detailed profile info |
| `PUT` | `/users/profile` | Private | Update full name, email, phone |
| `POST` | `/users/avatar` | Private | Upload profile picture (multipart/form-data) |
| `GET` | `/users/favorites` | Private | Get list of user's saved tourist places |
| `POST` | `/users/favorites/:placeId` | Private | Add/Toggle place to favorites |
| `DELETE` | `/users/favorites/:placeId` | Private | Remove place from favorites |
| `GET` | `/users/recently-viewed` | Private | Get user's recently viewed places |
| `POST` | `/users/recently-viewed` | Private | Record place view event |

---

## 🏛️ 3. States Endpoints (`/api/v1/states`)

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/states` | Public | List all Indian states |
| `GET` | `/states/:id` | Public | Get state details & list of districts |
| `POST` | `/states` | Admin | Create state |
| `PUT` | `/states/:id` | Admin | Update state details |
| `DELETE` | `/states/:id` | Admin | Delete state |

---

## 🏙️ 4. Districts Endpoints (`/api/v1/districts`)

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/districts` | Public | List all districts (optional `?stateId=kerala`) |
| `GET` | `/districts/:id` | Public | Get district details & list of tourist places |
| `POST` | `/districts` | Admin | Create district |

---

## 📍 5. Tourist Places & Search Endpoints (`/api/v1/places` & `/api/v1/search`)

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/places` | Public | List places (supports `?category=mountains`, `?stateId=kerala`, `?search=backwaters`) |
| `GET` | `/places/:id` | Public | Get full tourist place details (hours, fee, tips, hotels, dining) |
| `GET` | `/search?q=query` | Public | Live multi-entity search across states, districts & places |
| `POST` | `/places` | Admin | Create tourist place |
| `PUT` | `/places/:id` | Admin | Update tourist place |
| `DELETE` | `/places/:id` | Admin | Delete tourist place |

---

## ⭐ 6. Reviews, Feedback & Admin Endpoints

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/reviews/:placeId` | Public | Get reviews for a tourist place |
| `POST` | `/reviews` | Private | Submit place review & rating |
| `POST` | `/contact` | Public | Submit complaint or feedback |
| `GET` | `/admin/stats` | Admin | View platform counters (users, states, places, reviews) |
| `GET` | `/admin/users` | Admin | List all registered platform users |

---

## 🔌 Connecting Frontend to Live Backend (Optional Helper)

If you wish to switch your frontend calls from static `data.js` / `localStorage` to your live Node.js Express backend, you can set `window.API_BASE_URL = 'http://localhost:5000/api/v1';` and perform standard `fetch()` API calls to these endpoints.

Your current frontend codebase remains **100% untouched** and fully functional as requested!
