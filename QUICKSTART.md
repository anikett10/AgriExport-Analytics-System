# Quick Start Guide

## 🚀 Getting Started in 5 Minutes

### Step 1: Prerequisites Check

- ✅ Node.js installed? Check with: `node --version`
- ✅ MongoDB running? Start with: `mongod`
- ✅ Browser ready? Chrome, Firefox, or Edge

### Step 2: Backend Setup (Terminal 1)

```bash
# Navigate to backend
cd backend

# Install dependencies (first time only)
npm install

# Seed sample data (first time only)
node seed.js

# Start the server
npm start
```

**Expected output:**

```
MongoDB connected successfully
Server running on port 5000
```

### Step 3: Frontend Setup (Terminal 2)

```bash
# Option A: Using Python (if installed)
cd frontend
python -m http.server 8000

# Option B: Using Node.js
cd frontend
npx http-server
```

**Expected output:**

```
Starting up http-server, serving ./
Available on: http://localhost:8000
```

### Step 4: Access the Dashboard

Open your browser and go to:

```
http://localhost:8000
```

You should see the AgriExport Analytics Dashboard! 🎉

---

## 📊 Dashboard Overview

### Navigation

- **Dashboard:** Overview with charts and metrics
- **Products:** List of all agricultural products
- **Analysis:** Profit margins and best countries
- **Pricing:** Recommended selling prices
- **Seasonal:** Export timing recommendations

### Key Features

1. **Summary Cards** - Quick metrics
   - Total Products
   - Best Export Country
   - Highest Profit
   - Total Markets

2. **Charts**
   - Profit by Country (Bar Chart)
   - Profit Distribution (Pie Chart)
   - Seasonal Trends (Line Chart)

3. **Data Tables** - Detailed analysis with search

---

## 🔧 Troubleshooting

### Backend won't start

```bash
# Check if port 5000 is in use
# Windows:
netstat -ano | findstr :5000

# Mac/Linux:
lsof -i :5000

# Kill the process and try again
```

### MongoDB connection error

```bash
# Ensure MongoDB is running
mongod --dbpath "C:\data\db"  # Windows
mongod                         # Mac/Linux
```

### Frontend can't reach backend

- Check CORS is enabled in backend/server.js
- Ensure backend is running on port 5000
- Check browser console for error messages

### Charts not showing

- Open browser DevTools (F12)
- Check Network tab for API calls
- Verify MongoDB has data: `db.products.find().count()`

---

## 📝 Sample Data

After running `node seed.js`, your database contains:

**Products:**

- Mangoes, Grapes, Cashews, Almonds, Turmeric, Pepper

**Markets:**

- USA, Germany, Japan, UK, UAE

**Analysis Results:**

- 30 product-country combinations
- Profit analysis for each combination
- Pricing recommendations
- Seasonal matching data

---

## 🎯 Test the System with New Dynamic Features

1. **Go to Dashboard** → See charts and metrics
2. **Click "Add Data"** → Add new product:
   - Name: Bananas
   - Category: Fresh Fruits
   - Cost: $4.50/kg
   - Season: Summer
   - Volume: 2000 kg
3. **Click "Add Market"** tab → Add new market:
   - Country: Singapore
   - Demand: High
   - Tariff: 2%
   - Currency: SGD
   - Exchange: 0.74
   - Season: Summer
4. **Click "Add Logistics"** tab → Link them:
   - Select Bananas + Singapore
   - Shipping: $2.80/kg
   - Days: 7
   - Mode: Sea
5. **Watch the magic!** → All data updates automatically
6. **Go to Dashboard** → Charts updated with new data
7. **Go to Analysis** → Profit calculations include new combo
8. **Go to Products/Markets** → See your new entries

---

## 📚 API Reference

Test API endpoints directly:

```bash
# Get all products
curl http://localhost:5000/api/products

# Get all markets
curl http://localhost:5000/api/markets

# Get profit analysis
curl http://localhost:5000/api/profit

# Get pricing recommendations
curl http://localhost:5000/api/pricing

# Get seasonal planning
curl http://localhost:5000/api/seasonal

# Health check
curl http://localhost:5000/api/health
```

---

## ⚡ NEW: Dynamic Data Management

### Add Data Instantly

Click **"Add Data"** to insert new records with form validation:

**Tab 1: Add Product**

- Automatic validation
- Success feedback
- Dropdowns refresh
- Charts update

**Tab 2: Add Market**

- Country details form
- Tariff & currency settings
- Season matching
- Auto-calculated analysis

**Tab 3: Add Logistics**

- Link products to markets
- Shipping cost details
- Transport mode selection
- Auto-refresh analysis

### Key Features

- ✅ Form validation with error messages
- ✅ Auto-populating dropdowns
- ✅ Real-time chart updates
- ✅ Success/error notifications
- ✅ Automatic data refresh
- ✅ Mobile responsive forms

### Example: Add Pineapples

```
1. Add Data → Add Product tab
2. Name: Pineapples
3. Category: Fresh Fruits
4. Cost: $5.25
5. Season: Summer
6. Volume: 1500 kg
7. Submit → Success ✓

8. Switch to Add Market tab
9. Country: Mexico
10. Demand: High
11. Tariff: 3.5%
12. Currency: MXN
13. Exchange: 0.058
14. Season: Summer
15. Submit → Success ✓

16. Switch to Add Logistics tab
17. Product: Pineapples
18. Market: Mexico
19. Shipping: $3.50/kg
20. Days: 5
21. Mode: Air
22. Submit → Success ✓

23. Dashboard charts automatically update!
24. Analysis includes new profit calculation
25. Best country analysis includes Mexico
```

### Refresh Options

- **Global Refresh:** 🔄 button in top-right
- **Section Refresh:** Refresh button in each section
- **Automatic:** Triggered after form submission

---

## 🎨 UI Highlights

- **Tab Navigation** for form organization
- **Color-coded Messages** (✓ Green = Success, ✗ Red = Error)
- **Empty State Helpers** guide users to add data
- **Action Buttons** in data tables
- **Emoji Indicators** for quick scanning
- **Responsive Grid** layouts

---

## 📖 Full Documentation

For comprehensive details about dynamic features, see:

- [DYNAMIC_FEATURES_GUIDE.md](DYNAMIC_FEATURES_GUIDE.md)

---

## 🛑 Stopping the Application

1. **Backend:** Press `Ctrl+C` in Terminal 1
2. **Frontend:** Press `Ctrl+C` in Terminal 2
3. **MongoDB:** Press `Ctrl+C` in MongoDB terminal

---

## 📖 Next Steps

- Explore all dashboard pages
- Modify sample data in `backend/seed.js`
- Add more products or markets
- Customize styling in `frontend/styles.css`
- Extend API endpoints as needed

---

**Happy Analyzing! 🌾📊**
