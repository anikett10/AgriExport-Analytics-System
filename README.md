# AgriExport Analytics System

A MongoDB-based analytics system for agricultural export decision-making with profit analysis, pricing strategies, and seasonal planning.

## Project Structure

```
BDA EXP7/
├── backend/
│   ├── models/
│   │   ├── Product.js      (Product schema)
│   │   ├── Market.js       (Market schema)
│   │   ├── Logistics.js    (Shipping details)
│   │   └── Pricing.js      (Pricing strategy)
│   ├── routes/
│   │   ├── products.js     (Product endpoints)
│   │   ├── markets.js      (Market endpoints)
│   │   ├── profit.js       (Profit analysis endpoints)
│   │   ├── pricing.js      (Pricing endpoints)
│   │   └── seasonal.js     (Seasonal planning endpoints)
│   ├── server.js           (Express server)
│   ├── seed.js             (Database seeding)
│   ├── package.json        (Dependencies)
│   └── .env                (Environment config)
├── frontend/
│   ├── index.html          (Main dashboard)
│   ├── app.js              (Frontend logic)
│   └── styles.css          (Styling)
└── prd.txt                 (Product requirements)
```

## Installation & Setup

### Prerequisites

- Node.js (v14+)
- MongoDB (running on localhost:27017)

### Backend Setup

1. **Install dependencies:**

   ```bash
   cd backend
   npm install
   ```

2. **Seed the database:**

   ```bash
   node seed.js
   ```

3. **Start the server:**

   ```bash
   npm start
   # or for development with auto-reload:
   npm run dev
   ```

   The backend will run on `http://localhost:5000`

### Frontend Setup

1. **Open in browser:**
   - Open `frontend/index.html` in your browser
   - Or use a simple HTTP server:
     ```bash
     cd frontend
     python -m http.server 8000
     # or with Node.js:
     npx http-server
     ```

   The frontend will run on `http://localhost:8000`

## Features Implemented

### ✅ Product Management

- View all products (mangoes, grapes, cashews, etc.)
- Display category, cost structure, and harvest season

### ✅ Market Analysis

- View country details (demand, tariffs, currency)
- Exchange rate handling for pricing

### ✅ Profit Analysis

- Calculate total cost, tariff cost, and profit per kg
- Identify most profitable country-product combinations
- Filter low-profit combinations (<10% margin)

### ✅ Competitive Pricing Strategy

- Recommend selling prices based on cost + margin
- Display competitive pricing options

### ✅ Profitability Matrix

- All product-country combinations analysis
- Top 3 most profitable combinations
- Low-profit combinations highlighting

### ✅ Seasonal Export Planning

- Match harvest seasons with country demand
- Seasonal timing recommendations

### ✅ Dashboard with Charts

- **Bar Chart:** Profit per country
- **Pie Chart:** Profit distribution by country
- **Line Chart:** Seasonal matching trends
- **Summary Cards:** Quick metrics overview

## API Endpoints

| Endpoint                   | Method | Description            |
| -------------------------- | ------ | ---------------------- |
| `/api/products`            | GET    | All products           |
| `/api/markets`             | GET    | All markets            |
| `/api/profit`              | GET    | Profit analysis matrix |
| `/api/profit/best-country` | GET    | Best export country    |
| `/api/pricing`             | GET    | Recommended pricing    |
| `/api/seasonal`            | GET    | Seasonal planning      |
| `/api/health`              | GET    | Health check           |

## Database Schema

### Products Collection

```javascript
{
  name: String,
  category: String,        // Fresh Fruits, Dry Fruits, Spices
  costPerKg: Number,
  harvestSeason: String,
  productionVolume: Number,
  unit: String
}
```

### Markets Collection

```javascript
{
  country: String,
  demandLevel: String,     // High, Medium, Low
  tariffPercentage: Number,
  currency: String,
  exchangeRate: Number,
  season: String
}
```

### Logistics Collection

```javascript
{
  productId: ObjectId,
  marketId: ObjectId,
  shippingCostPerKg: Number,
  shippingDays: Number,
  transportMode: String    // Air, Sea, Road
}
```

### Pricing Collection

```javascript
{
  productId: ObjectId,
  marketId: ObjectId,
  suggestedSellingPrice: Number,
  profitMarginPercentage: Number,
  competitivePrice: Number
}
```

## Tech Stack

- **Frontend:** HTML5, CSS3, JavaScript, Chart.js
- **Backend:** Node.js, Express.js
- **Database:** MongoDB with Mongoose
- **Charts:** Chart.js for visualizations

## Sample Data

The `seed.js` script creates:

- **6 Products:** Mangoes, Grapes, Cashews, Almonds, Turmeric, Pepper
- **5 Markets:** USA, Germany, Japan, UK, UAE
- **30 Logistics Records:** All product-market combinations

## How to Use

1. **Dashboard:** View overall metrics and charts
2. **Products:** Browse all available products
3. **Analysis:** Analyze profit margins and identify best markets
4. **Pricing:** Check recommended selling prices
5. **Seasonal:** Plan exports based on seasonal demand

## Expected Output

- Identification of best export countries
- Optimized pricing strategies
- Profitability insights with visualizations
- Seasonal export recommendations

## Future Enhancements

- AI-based demand prediction
- Real-time market data integration
- Mobile application
- User authentication system
- Advanced analytics and forecasting

## Connection Flow

```
Frontend (GUI)
    ↓ (HTTP Requests)
Backend (Node.js + Express)
    ↓ (Mongoose Queries)
MongoDB Database
```

## Environment Variables

Create a `.env` file in the backend folder:

```
MONGO_URI=mongodb://localhost:27017/AgriExportDB
PORT=5000
NODE_ENV=development
```

## Troubleshooting

**MongoDB not connecting?**

- Ensure MongoDB is running: `mongod`
- Check connection string in `.env`

**CORS errors in frontend?**

- Backend is configured with CORS enabled
- Ensure both frontend and backend URLs are accessible

**Charts not displaying?**

- Check browser console for API errors
- Ensure Chart.js CDN is accessible
- Verify MongoDB has data (run seed.js)

## License

This project is part of BDA Experiment 7.
