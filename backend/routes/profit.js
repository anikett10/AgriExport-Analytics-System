const express = require('express');
const Product = require('../models/Product');
const Market = require('../models/Market');
const Logistics = require('../models/Logistics');
const router = express.Router();

// Profit analysis - all combinations
router.get('/', async (req, res) => {
  try {
    const profits = await Product.aggregate([
      {
        $lookup: {
          from: 'markets',
          localField: '_id',
          foreignField: '_id',
          as: 'marketData',
        },
      },
      {
        $addFields: {
          profitAnalysis: {
            $map: {
              input: { $range: [0, 1] },
              as: 'item',
              in: {
                productId: '$_id',
                productName: '$name',
              },
            },
          },
        },
      },
    ]);

    // Get all products and markets
    const products = await Product.find();
    const markets = await Market.find();

    const profitMatrix = [];

    for (const product of products) {
      for (const market of markets) {
        const logistics = await Logistics.findOne({
          productId: product._id,
          marketId: market._id,
        });

        const totalCost =
          product.costPerKg + (logistics ? logistics.shippingCostPerKg : 0);
        const tariffCost = (totalCost * market.tariffPercentage) / 100;
        const profitPerKg = (market.exchangeRate * 50 - (totalCost + tariffCost)) / market.exchangeRate; // Assuming base selling price
        const profitMargin = ((profitPerKg / totalCost) * 100).toFixed(2);

        profitMatrix.push({
          productId: product._id,
          productName: product.name,
          productCategory: product.category,
          marketId: market._id,
          country: market.country,
          totalCost: totalCost.toFixed(2),
          tariffCost: tariffCost.toFixed(2),
          profitPerKg: profitPerKg.toFixed(2),
          profitMargin: parseFloat(profitMargin),
        });
      }
    }

    res.json(profitMatrix);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get best country
router.get('/best-country', async (req, res) => {
  try {
    const products = await Product.find();
    const markets = await Market.find();

    let bestProfit = -Infinity;
    let bestCombination = null;

    for (const product of products) {
      for (const market of markets) {
        const logistics = await Logistics.findOne({
          productId: product._id,
          marketId: market._id,
        });

        const totalCost =
          product.costPerKg + (logistics ? logistics.shippingCostPerKg : 0);
        const tariffCost = (totalCost * market.tariffPercentage) / 100;
        const profitPerKg = 50 - (totalCost + tariffCost) / market.exchangeRate;

        if (profitPerKg > bestProfit) {
          bestProfit = profitPerKg;
          bestCombination = {
            productName: product.name,
            country: market.country,
            profitPerKg: profitPerKg.toFixed(2),
          };
        }
      }
    }

    res.json(bestCombination);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
