const mongoose = require('mongoose');

const marketSchema = new mongoose.Schema({
  country: {
    type: String,
    required: true,
  },
  demandLevel: {
    type: String,
    enum: ['High', 'Medium', 'Low'],
    required: true,
  },
  tariffPercentage: {
    type: Number,
    required: true,
  },
  currency: {
    type: String,
    required: true,
  },
  exchangeRate: {
    type: Number,
    required: true,
  },
  season: {
    type: String,
    required: true,
  },
});

module.exports = mongoose.model('Market', marketSchema);
