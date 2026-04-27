const mongoose = require('mongoose');
const Product = require('./models/Product');
const Market = require('./models/Market');
const Logistics = require('./models/Logistics');
require('dotenv').config();

const mongoURI = process.env.MONGO_URI || 'mongodb://localhost:27017/AgriExportDB';

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(mongoURI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('Connected to MongoDB');

    // Clear existing data
    await Product.deleteMany({});
    await Market.deleteMany({});
    await Logistics.deleteMany({});
    console.log('Cleared existing data');

    // Create Products
    const products = await Product.insertMany([
      {
        name: 'Mangoes',
        category: 'Fresh Fruits',
        costPerKg: 8,
        harvestSeason: 'Summer',
        productionVolume: 5000,
        unit: 'kg',
      },
      {
        name: 'Grapes',
        category: 'Fresh Fruits',
        costPerKg: 12,
        harvestSeason: 'Autumn',
        productionVolume: 3000,
        unit: 'kg',
      },
      {
        name: 'Cashews',
        category: 'Dry Fruits',
        costPerKg: 25,
        harvestSeason: 'Spring',
        productionVolume: 1000,
        unit: 'kg',
      },
      {
        name: 'Almonds',
        category: 'Dry Fruits',
        costPerKg: 30,
        harvestSeason: 'Autumn',
        productionVolume: 800,
        unit: 'kg',
      },
      {
        name: 'Turmeric',
        category: 'Spices',
        costPerKg: 15,
        harvestSeason: 'Winter',
        productionVolume: 2000,
        unit: 'kg',
      },
      {
        name: 'Pepper',
        category: 'Spices',
        costPerKg: 20,
        harvestSeason: 'Winter',
        productionVolume: 1500,
        unit: 'kg',
      },
    ]);
    console.log(`Created ${products.length} products`);

    // Create Markets
    const markets = await Market.insertMany([
      {
        country: 'USA',
        demandLevel: 'High',
        tariffPercentage: 5,
        currency: 'USD',
        exchangeRate: 1.0,
        season: 'Summer',
      },
      {
        country: 'Germany',
        demandLevel: 'High',
        tariffPercentage: 8,
        currency: 'EUR',
        exchangeRate: 0.85,
        season: 'Autumn',
      },
      {
        country: 'Japan',
        demandLevel: 'Medium',
        tariffPercentage: 12,
        currency: 'JPY',
        exchangeRate: 110,
        season: 'Spring',
      },
      {
        country: 'UK',
        demandLevel: 'High',
        tariffPercentage: 6,
        currency: 'GBP',
        exchangeRate: 0.73,
        season: 'Summer',
      },
      {
        country: 'UAE',
        demandLevel: 'Medium',
        tariffPercentage: 3,
        currency: 'AED',
        exchangeRate: 3.67,
        season: 'Winter',
      },
    ]);
    console.log(`Created ${markets.length} markets`);

    // Create Logistics
    const logistics = [];
    for (let i = 0; i < products.length; i++) {
      for (let j = 0; j < markets.length; j++) {
        const shippingCost = Math.random() * 5 + 2; // 2-7 per kg
        logistics.push({
          productId: products[i]._id,
          marketId: markets[j]._id,
          shippingCostPerKg: parseFloat(shippingCost.toFixed(2)),
          shippingDays: Math.floor(Math.random() * 30) + 5,
          transportMode: ['Air', 'Sea', 'Road'][Math.floor(Math.random() * 3)],
        });
      }
    }
    await Logistics.insertMany(logistics);
    console.log(`Created ${logistics.length} logistics entries`);

    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
