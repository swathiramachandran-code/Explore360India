const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, 'Full name is required'],
      trim: true,
    },
    email: {
      type: String,
      required: false,
      lowercase: true,
      trim: true,
      sparse: true,
    },
    phone: {
      type: String,
      required: false,
      trim: true,
      sparse: true,
    },
    avatar: {
      type: String,
      default: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Wanderer',
    },
    role: {
      type: String,
      enum: ['user', 'admin'],
      default: 'user',
    },
    otp: {
      code: { type: String, default: null },
      expiresAt: { type: Date, default: null },
    },
    favorites: [
      {
        type: String, // placeId reference
        ref: 'Place',
      },
    ],
    recentlyViewed: [
      {
        placeId: { type: String, ref: 'Place' },
        viewedAt: { type: Date, default: Date.now },
      },
    ],
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('User', userSchema);
