const mongoose = require('mongoose');

const placeSchema = new mongoose.Schema(
  {
    placeId: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    districtId: {
      type: String,
      required: true,
      ref: 'District',
    },
    stateId: {
      type: String,
      required: true,
      ref: 'State',
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    image: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      enum: ['mountains', 'islands', 'deserts', 'plains', 'river banks', 'general'],
      default: 'general',
    },
    openingTime: { type: String, default: '09:00 AM' },
    closingTime: { type: String, default: '06:00 PM' },
    entryFee: { type: String, default: 'Free' },
    bestTimeToVisit: { type: String, default: 'October to March' },
    location: { type: String, required: true },
    mapsUrl: { type: String, default: '' },
    rating: { type: Number, default: 4.5 },
    thingsToDo: [{ type: String }],
    travelTips: [{ type: String }],
    nearbyHotels: [
      {
        name: { type: String, required: true },
        distance: { type: String, required: true },
        rating: { type: Number, default: 4.0 },
      },
    ],
    nearbyRestaurants: [
      {
        name: { type: String, required: true },
        cuisine: { type: String, required: true },
        rating: { type: Number, default: 4.0 },
      },
    ],
  },
  {
    timestamps: true,
  }
);

// Search Index
placeSchema.index({ name: 'text', description: 'text', location: 'text' });

module.exports = mongoose.model('Place', placeSchema);
