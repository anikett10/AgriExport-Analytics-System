const express = require('express');
const Product = require('../models/Product');
const Market = require('../models/Market');
const router = express.Router();

// Get seasonal export planning
router.get('/', async (req, res) => {
  try {
    const products = await Product.find();
    const markets = await Market.find();

    const seasonalPlan = [];

    for (const product of products) {
      for (const market of markets) {
        // Match harvest season with market season
        const isSeasonMatch = product.harvestSeason === market.season;
        const recommendation = isSeasonMatch
          ? `Best time to export ${product.name} to ${market.country}`
          : `Sub-optimal timing for ${product.name} in ${market.country}`;

        seasonalPlan.push({
          productId: product._id,
          productName: product.name,
          harvestSeason: product.harvestSeason,
          marketId: market._id,
          country: market.country,
          marketSeason: market.season,
          seasonMatch: isSeasonMatch,
          recommendation,
        });
      }
    }

    res.json(seasonalPlan);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
