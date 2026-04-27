const express = require('express');
const Market = require('../models/Market');
const router = express.Router();

// Get all markets
router.get('/', async (req, res) => {
  try {
    const markets = await Market.find();
    res.json(markets);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get market by ID
router.get('/:id', async (req, res) => {
  try {
    const market = await Market.findById(req.params.id);
    if (!market) return res.status(404).json({ message: 'Market not found' });
    res.json(market);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create market
router.post('/', async (req, res) => {
  const market = new Market(req.body);
  try {
    const newMarket = await market.save();
    res.status(201).json(newMarket);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Update market
router.put('/:id', async (req, res) => {
  try {
    const market = await Market.findById(req.params.id);
    if (!market) return res.status(404).json({ message: 'Market not found' });
    Object.assign(market, req.body);
    const updated = await market.save();
    res.json(updated);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;
