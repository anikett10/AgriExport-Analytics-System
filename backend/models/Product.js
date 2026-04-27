const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    enum: ['Fresh Fruits', 'Dry Fruits', 'Spices'],
    required: true,
  },
  costPerKg: {
    type: Number,
    required: true,
  },
  harvestSeason: {
    type: String,
    required: true,
  },
  productionVolume: {
    type: Number,
    required: true,
  },
  unit: {
    type: String,
    default: 'kg',
  },
});

module.exports = mongoose.model('Product', productSchema);
