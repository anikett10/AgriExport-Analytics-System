const express = require('express');
const Logistics = require('../models/Logistics');
const router = express.Router();

// Get all logistics records
router.get('/', async (req, res) => {
  try {
    const logistics = await Logistics.find()
      .populate('productId')
      .populate('marketId');
    res.json(logistics);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get logistics by product and market
router.get('/:productId/:marketId', async (req, res) => {
  try {
    const logistic = await Logistics.findOne({
      productId: req.params.productId,
      marketId: req.params.marketId,
    })
      .populate('productId')
      .populate('marketId');
    if (!logistic) return res.status(404).json({ message: 'Logistics record not found' });
    res.json(logistic);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create logistics record
router.post('/', async (req, res) => {
  const logistic = new Logistics(req.body);
  try {
    const newLogistic = await logistic.save();
    res.status(201).json(newLogistic);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Update logistics record
router.put('/:id', async (req, res) => {
  try {
    const logistic = await Logistics.findById(req.params.id);
    if (!logistic) return res.status(404).json({ message: 'Logistics record not found' });
    Object.assign(logistic, req.body);
    const updated = await logistic.save();
    res.json(updated);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;
