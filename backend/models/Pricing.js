const mongoose = require('mongoose');

const pricingSchema = new mongoose.Schema({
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
  suggestedSellingPrice: {
    type: Number,
    required: true,
  },
  profitMarginPercentage: {
    type: Number,
    required: true,
  },
  competitivePrice: {
    type: Number,
    required: true,
  },
});

module.exports = mongoose.model('Pricing', pricingSchema);
