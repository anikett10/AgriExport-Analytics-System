const express = require('express');
const Pricing = require('../models/Pricing');
const Product = require('../models/Product');
const Market = require('../models/Market');
const Logistics = require('../models/Logistics');
const router = express.Router();

// Get recommended pricing
router.get('/', async (req, res) => {
  try {
    const products = await Product.find();
    const markets = await Market.find();
    const pricing = [];

    for (const product of products) {
      for (const market of markets) {
        const logistics = await Logistics.findOne({
          productId: product._id,
          marketId: market._id,
        });

        const totalCost =
          product.costPerKg + (logistics ? logistics.shippingCostPerKg : 0);
        const tariffCost = (totalCost * market.tariffPercentage) / 100;
        const costPerKg = totalCost + tariffCost;

        // Recommend 20% profit margin
        const suggestedSellingPrice = costPerKg * 1.2;
        const competitivePrice = costPerKg * 1.15; // 15% margin for competition

        pricing.push({
          productId: product._id,
          productName: product.name,
          marketId: market._id,
          country: market.country,
          costPerKg: costPerKg.toFixed(2),
          suggestedSellingPrice: suggestedSellingPrice.toFixed(2),
          competitivePrice: competitivePrice.toFixed(2),
          profitMarginPercentage: 20,
        });
      }
    }

    res.json(pricing);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
