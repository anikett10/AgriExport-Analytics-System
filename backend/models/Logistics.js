const mongoose = require('mongoose');

const logisticsSchema = new mongoose.Schema({
  productId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: true,
  },
  marketId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Market',
    required: true,
  },
  shippingCostPerKg: {
    type: Number,
    required: true,
  },
  shippingDays: {
    type: Number,
    required: true,
  },
  transportMode: {
    type: String,
    enum: ['Air', 'Sea', 'Road'],
    required: true,
  },
});

module.exports = mongoose.model('Logistics', logisticsSchema);
