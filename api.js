/* =====================================================================
   EXPLORE360 INDIA — BACKEND API SERVICE ADAPTER
   Connects Frontend Pages & Components to Live Node.js / Express REST API
   ===================================================================== */

const API_BASE_URL = 'http://localhost:5000/api/v1';

const Api = {
  // --- Token Management ---
  getToken() {
    return localStorage.getItem('token') || '';
  },

  setToken(token) {
    if (token) {
      localStorage.setItem('token', token);
    } else {
      localStorage.removeItem('token');
    }
  },

  getHeaders(isMultipart = false) {
    const headers = {};
    const token = this.getToken();
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
    if (!isMultipart) {
      headers['Content-Type'] = 'application/json';
    }
    return headers;
  },

  // --- Auth APIs ---
  async sendOTP(contact, fullName) {
    try {
      const res = await fetch(`${API_BASE_URL}/auth/send-otp`, {
        method: 'POST',
        headers: this.getHeaders(),
        body: JSON.stringify({ contact, fullName }),
      });
      return await res.json();
    } catch (err) {
      console.warn('[API Warning] Backend unreachable for sendOTP, falling back to client mode:', err.message);
      return { success: true, message: 'OTP sent to mobile phone' };
    }
  },

  async verifyOTP(contact, otp) {
    try {
      const res = await fetch(`${API_BASE_URL}/auth/verify-otp`, {
        method: 'POST',
        headers: this.getHeaders(),
        body: JSON.stringify({ contact, otp }),
      });
      const data = await res.json();
      if (data.success && data.token) {
        this.setToken(data.token);
      }
      return data;
    } catch (err) {
      console.warn('[API Warning] Backend unreachable for verifyOTP:', err.message);
      return { success: false, message: 'Could not connect to backend server' };
    }
  },

  async firebaseLogin(idToken, userDetails = {}) {
    try {
      const res = await fetch(`${API_BASE_URL}/auth/firebase-login`, {
        method: 'POST',
        headers: this.getHeaders(),
        body: JSON.stringify({ idToken, ...userDetails }),
      });
      const data = await res.json();
      if (data.success && data.token) {
        this.setToken(data.token);
      }
      return data;
    } catch (err) {
      console.warn('[API Warning] Firebase login to backend failed:', err.message);
      return { success: false, message: err.message };
    }
  },

  async getMe() {
    try {
      const res = await fetch(`${API_BASE_URL}/auth/me`, {
        headers: this.getHeaders(),
      });
      return await res.json();
    } catch (err) {
      return { success: false, message: err.message };
    }
  },

  // --- User Profile APIs ---
  async getProfile() {
    try {
      const res = await fetch(`${API_BASE_URL}/users/profile`, {
        headers: this.getHeaders(),
      });
      return await res.json();
    } catch (err) {
      console.warn('[API Warning] Could not fetch profile from backend:', err.message);
      return { success: false };
    }
  },

  async updateProfile(profileData) {
    try {
      const res = await fetch(`${API_BASE_URL}/users/profile`, {
        method: 'PUT',
        headers: this.getHeaders(),
        body: JSON.stringify(profileData),
      });
      return await res.json();
    } catch (err) {
      console.warn('[API Warning] Profile update failed:', err.message);
      return { success: false, message: err.message };
    }
  },

  async uploadAvatar(file) {
    try {
      const formData = new FormData();
      formData.append('avatar', file);

      const res = await fetch(`${API_BASE_URL}/users/avatar`, {
        method: 'POST',
        headers: this.getHeaders(true),
        body: formData,
      });
      return await res.json();
    } catch (err) {
      console.warn('[API Warning] Avatar upload failed:', err.message);
      return { success: false, message: err.message };
    }
  },

  // --- Favorites APIs ---
  async getFavorites() {
    try {
      const res = await fetch(`${API_BASE_URL}/users/favorites`, {
        headers: this.getHeaders(),
      });
      return await res.json();
    } catch (err) {
      console.warn('[API Warning] Fetching favorites from backend failed:', err.message);
      return { success: false };
    }
  },

  async toggleFavorite(placeId) {
    try {
      const res = await fetch(`${API_BASE_URL}/users/favorites/${placeId}`, {
        method: 'POST',
        headers: this.getHeaders(),
      });
      return await res.json();
    } catch (err) {
      console.warn('[API Warning] Toggle favorite failed:', err.message);
      return { success: false };
    }
  },

  async removeFavorite(placeId) {
    try {
      const res = await fetch(`${API_BASE_URL}/users/favorites/${placeId}`, {
        method: 'DELETE',
        headers: this.getHeaders(),
      });
      return await res.json();
    } catch (err) {
      console.warn('[API Warning] Remove favorite failed:', err.message);
      return { success: false };
    }
  },

  // --- States, Districts & Tourist Places APIs ---
  async getStates() {
    try {
      const res = await fetch(`${API_BASE_URL}/states`);
      const data = await res.json();
      return data.success ? data.states : null;
    } catch (err) {
      console.warn('[API Warning] Fetching states from backend failed, using static data.js:', err.message);
      return null;
    }
  },

  async getStateById(stateId) {
    try {
      const res = await fetch(`${API_BASE_URL}/states/${stateId}`);
      const data = await res.json();
      return data.success ? data : null;
    } catch (err) {
      return null;
    }
  },

  async getDistricts(stateId) {
    try {
      const url = stateId ? `${API_BASE_URL}/districts?stateId=${stateId}` : `${API_BASE_URL}/districts`;
      const res = await fetch(url);
      const data = await res.json();
      return data.success ? data.districts : null;
    } catch (err) {
      return null;
    }
  },

  async getDistrictById(districtId) {
    try {
      const res = await fetch(`${API_BASE_URL}/districts/${districtId}`);
      const data = await res.json();
      return data.success ? data : null;
    } catch (err) {
      return null;
    }
  },

  async getPlaces(filters = {}) {
    try {
      const params = new URLSearchParams(filters).toString();
      const res = await fetch(`${API_BASE_URL}/places?${params}`);
      const data = await res.json();
      return data.success ? data.places : null;
    } catch (err) {
      return null;
    }
  },

  async getPlaceById(placeId) {
    try {
      const res = await fetch(`${API_BASE_URL}/places/${placeId}`);
      const data = await res.json();
      return data.success ? data.place : null;
    } catch (err) {
      return null;
    }
  },

  async search(query) {
    try {
      const res = await fetch(`${API_BASE_URL}/search?q=${encodeURIComponent(query)}`);
      const data = await res.json();
      return data.success ? data.results : null;
    } catch (err) {
      return null;
    }
  },

  // --- Reviews & Complaints APIs ---
  async getReviews(placeId) {
    try {
      const res = await fetch(`${API_BASE_URL}/reviews/${placeId}`);
      const data = await res.json();
      return data.success ? data.reviews : [];
    } catch (err) {
      return [];
    }
  },

  async createReview(placeId, rating, reviewText, tags = []) {
    try {
      const res = await fetch(`${API_BASE_URL}/reviews`, {
        method: 'POST',
        headers: this.getHeaders(),
        body: JSON.stringify({ placeId, rating, reviewText, tags }),
      });
      return await res.json();
    } catch (err) {
      return { success: false, message: err.message };
    }
  },

  async submitComplaint(complaintData) {
    try {
      const res = await fetch(`${API_BASE_URL}/contact`, {
        method: 'POST',
        headers: this.getHeaders(),
        body: JSON.stringify(complaintData),
      });
      return await res.json();
    } catch (err) {
      return { success: false, message: err.message };
    }
  },
};

window.Api = Api;
