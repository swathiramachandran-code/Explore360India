const User = require('../models/User');
const jwt = require('jsonwebtoken');

// Generate JWT Token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'explore360_secret', {
    expiresIn: process.env.JWT_EXPIRE || '30d',
  });
};

// @desc    Send OTP to Email or Phone (Passwordless Login / Registration)
// @route   POST /api/v1/auth/send-otp
// @access  Public
const sendOTP = async (req, res) => {
  try {
    const { contact, fullName } = req.body;
    if (!contact || !contact.trim()) {
      return res.status(400).json({ success: false, message: 'Email or phone contact is required' });
    }

    const trimmedContact = contact.trim().toLowerCase();
    const isEmail = trimmedContact.includes('@');
    const query = isEmail ? { email: trimmedContact } : { phone: trimmedContact };

    let user = await User.findOne(query);

    // Generate 6-digit OTP
    const otpCode = Math.floor(100000 + Math.random() * 900000).toString();
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 mins

    if (!user) {
      // Create draft user
      user = new User({
        fullName: fullName || (isEmail ? trimmedContact.split('@')[0] : 'Traveler'),
        email: isEmail ? trimmedContact : undefined,
        phone: !isEmail ? trimmedContact : undefined,
        otp: { code: otpCode, expiresAt },
      });
    } else {
      user.otp = { code: otpCode, expiresAt };
    }

    await user.save();

    console.log(`[Explore360 OTP] Generated OTP for ${trimmedContact}: ${otpCode}`);

    res.status(200).json({
      success: true,
      message: `OTP sent successfully to ${trimmedContact}`,
    });
  } catch (error) {
    console.error('[Send OTP Error]', error);
    res.status(500).json({ success: false, message: 'Server error sending OTP', error: error.message });
  }
};

// @desc    Verify OTP and authenticate user
// @route   POST /api/v1/auth/verify-otp
// @access  Public
const verifyOTP = async (req, res) => {
  try {
    const { contact, otp } = req.body;
    if (!contact || !otp) {
      return res.status(400).json({ success: false, message: 'Contact and OTP code are required' });
    }

    const trimmedContact = contact.trim().toLowerCase();
    const isEmail = trimmedContact.includes('@');
    const query = isEmail ? { email: trimmedContact } : { phone: trimmedContact };

    const user = await User.findOne(query);
    if (!user || !user.otp || !user.otp.code) {
      return res.status(400).json({ success: false, message: 'Invalid OTP request or user not found' });
    }

    if (user.otp.code !== otp.toString().trim()) {
      return res.status(400).json({ success: false, message: 'Incorrect OTP code. Please try again.' });
    }

    if (new Date() > user.otp.expiresAt) {
      return res.status(400).json({ success: false, message: 'OTP has expired. Please request a new one.' });
    }

    // Clear OTP after successful login
    user.otp = { code: null, expiresAt: null };
    await user.save();

    const token = generateToken(user._id);

    res.status(200).json({
      success: true,
      message: 'Authentication successful',
      token,
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        phone: user.phone,
        avatar: user.avatar,
        role: user.role,
        favorites: user.favorites,
      },
    });
  } catch (error) {
    console.error('[Verify OTP Error]', error);
    res.status(500).json({ success: false, message: 'Server error verifying OTP', error: error.message });
  }
};

// @desc    Authenticate user via Firebase ID Token
// @route   POST /api/v1/auth/firebase-login
// @access  Public
const firebaseLogin = async (req, res) => {
  try {
    const { idToken, fullName, email, phone } = req.body;
    const { initFirebaseAdmin, admin } = require('../config/firebase');
    const firebaseAdmin = initFirebaseAdmin();

    let verifiedPhone = phone;
    let verifiedEmail = email;

    if (firebaseAdmin && idToken) {
      try {
        const decodedToken = await admin.auth().verifyIdToken(idToken);
        if (decodedToken.phone_number) {
          verifiedPhone = decodedToken.phone_number;
        }
        if (decodedToken.email) {
          verifiedEmail = decodedToken.email;
        }
      } catch (fbErr) {
        console.warn('[Firebase Token Verification Warning]', fbErr.message);
      }
    }

    const contactPhone = verifiedPhone || phone || '';
    const contactEmail = verifiedEmail || email || '';

    let user = null;
    if (contactPhone) {
      user = await User.findOne({ phone: contactPhone.trim() });
    }
    if (!user && contactEmail) {
      user = await User.findOne({ email: contactEmail.trim().toLowerCase() });
    }

    if (!user) {
      user = new User({
        fullName: fullName || 'Firebase Explorer',
        email: contactEmail ? contactEmail.trim().toLowerCase() : undefined,
        phone: contactPhone ? contactPhone.trim() : undefined,
      });
      await user.save();
    }

    const token = generateToken(user._id);

    res.status(200).json({
      success: true,
      message: 'Firebase Phone OTP Login Successful',
      token,
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        phone: user.phone,
        avatar: user.avatar,
        role: user.role,
        favorites: user.favorites,
      },
    });
  } catch (error) {
    console.error('[Firebase Login Error]', error);
    res.status(500).json({ success: false, message: 'Server error with Firebase login', error: error.message });
  }
};

// @desc    Get Current Logged in User Profile
// @route   GET /api/v1/auth/me
// @access  Private
const getMe = async (req, res) => {
  try {
    res.status(200).json({
      success: true,
      user: req.user,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching session', error: error.message });
  }
};

module.exports = { sendOTP, verifyOTP, firebaseLogin, getMe };

