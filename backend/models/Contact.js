const mongoose = require('mongoose');

const contactSchema = new mongoose.Schema(
  {
    placeId: {
      type: String,
      ref: 'Place',
      default: null,
    },
    category: {
      type: String,
      enum: ['safety', 'cleanliness', 'misleading', 'accessibility', 'overcharging', 'other'],
      default: 'other',
    },
    message: {
      type: String,
      required: true,
    },
    name: {
      type: String,
      default: 'Anonymous',
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
    status: {
      type: String,
      enum: ['pending', 'reviewed', 'resolved'],
      default: 'pending',
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Contact', contactSchema);
