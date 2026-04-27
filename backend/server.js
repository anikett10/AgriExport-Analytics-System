const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
const mongoURI = process.env.MONGO_URI || 'mongodb://localhost:27017/AgriExportDB';

mongoose.connect(mongoURI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
  .then(() => console.log('MongoDB connected successfully'))
  .catch((err) => console.log('MongoDB connection error:', err));

// Import Routes
const productRoutes = require('./routes/products');
const marketRoutes = require('./routes/markets');
const logisticsRoutes = require('./routes/logistics');
const profitRoutes = require('./routes/profit');
const pricingRoutes = require('./routes/pricing');
const seasonalRoutes = require('./routes/seasonal');

// Use Routes
app.use('/api/products', productRoutes);
app.use('/api/markets', marketRoutes);
app.use('/api/logistics', logisticsRoutes);
app.use('/api/profit', profitRoutes);
app.use('/api/pricing', pricingRoutes);
app.use('/api/seasonal', seasonalRoutes);

// Health Check
app.get('/api/health', (req, res) => {
  res.json({ status: 'Backend is running' });
});

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
