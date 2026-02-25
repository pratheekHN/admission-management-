const mongoose = require('mongoose');

const institutionSchema = new mongoose.Schema({
  code: {
    type: String,
    unique: true,
    required: true,
    uppercase: true
  },
  name: {
    type: String,
    required: true
  },
  city: String,
  state: String,
  contactEmail: String,
  contactPhone: String,
  supernumerarySeats: {
    type: Number,
    default: 0
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Institution', institutionSchema);
