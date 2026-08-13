const mongoose = require('mongoose');

const districtSchema = new mongoose.Schema(
  {
    districtId: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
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
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('District', districtSchema);
