const API_BASE_URL = 'http://localhost:5000/api';

let allProfits = [];
let allPricingData = [];
let allSeasonalData = [];
let allProducts = [];
let allMarkets = [];
let chartInstances = {};

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  initializeApp();
});

async function initializeApp() {
  await loadDashboard();
  await populateDropdowns();
}

// ============ NAVIGATION ============
function showDashboard() {
  switchSection('dashboard');
  refreshDashboard();
}

function showAddData() {
  switchSection('addData');
  populateDropdowns();
}

function showProducts() {
  switchSection('products');
  loadProducts();
}

function showMarkets() {
  switchSection('markets');
  loadMarkets();
}

function showAnalysis() {
  switchSection('analysis');
  loadAnalysis();
}

function showPricing() {
  switchSection('pricing');
  loadPricing();
}

function showSeasonal() {
  switchSection('seasonal');
  loadSeasonal();
}

function switchSection(sectionId) {
  document.querySelectorAll('.section').forEach((section) => {
    section.classList.remove('active');
  });

  document.querySelectorAll('.nav-btn').forEach((btn) => {
    btn.classList.remove('active');
  });

  document.getElementById(sectionId).classList.add('active');

  // Set active nav button
  const navBtnMap = {
    dashboard: 0,
    addData: 1,
    products: 2,
    markets: 3,
    analysis: 4,
    pricing: 5,
    seasonal: 6,
  };
  const btnIndex = navBtnMap[sectionId];
  if (btnIndex !== undefined) {
    document.querySelectorAll('.nav-btn')[btnIndex].classList.add('active');
  }
}

// ============ TAB SWITCHING ============
function switchTab(tabId) {
  document.querySelectorAll('.tab-content').forEach((tab) => {
    tab.classList.remove('active');
  });

  document.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.classList.remove('active');
  });

  document.getElementById(tabId).classList.add('active');

  // Set active button
  event.target.classList.add('active');
}

// ============ API CALLS ============
async function fetchData(endpoint) {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`);
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error(`Error fetching ${endpoint}:`, error);
    return null;
  }
}

async function postData(endpoint, data) {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error(`Error posting to ${endpoint}:`, error);
    throw error;
  }
}

// ============ DROPDOWN POPULATION ============
async function populateDropdowns() {
  try {
    allProducts = await fetchData('/products');
    allMarkets = await fetchData('/markets');

    // Product dropdown for Logistics
    const productSelect = document.getElementById('logisticsProductId');
    if (productSelect && allProducts) {
      productSelect.innerHTML = '<option value="">Select Product</option>';
      allProducts.forEach((product) => {
        const option = document.createElement('option');
        option.value = product._id;
        option.textContent = product.name;
        productSelect.appendChild(option);
      });
    }

    // Market dropdown for Logistics
    const marketSelect = document.getElementById('logisticsMarketId');
    if (marketSelect && allMarkets) {
      marketSelect.innerHTML = '<option value="">Select Country</option>';
      allMarkets.forEach((market) => {
        const option = document.createElement('option');
        option.value = market._id;
        option.textContent = market.country;
        marketSelect.appendChild(option);
      });
    }
  } catch (error) {
    console.error('Error populating dropdowns:', error);
  }
}

// ============ FORM SUBMISSIONS ============
async function submitProduct(event) {
  event.preventDefault();

  const productData = {
    name: document.getElementById('productName').value,
    category: document.getElementById('productCategory').value,
    costPerKg: parseFloat(document.getElementById('costPerKg').value),
    harvestSeason: document.getElementById('harvestSeason').value,
    productionVolume: parseFloat(document.getElementById('productionVolume').value),
    unit: 'kg',
  };

  try {
    const result = await postData('/products', productData);
    showMessage('productMessage', `Product "${result.name}" added successfully!`, 'success');
    event.target.reset();
    await populateDropdowns();
    await refreshAllData();
  } catch (error) {
    showMessage('productMessage', 'Error adding product. Please try again.', 'error');
  }
}

async function submitMarket(event) {
  event.preventDefault();

  const marketData = {
    country: document.getElementById('countryName').value,
    demandLevel: document.getElementById('demandLevel').value,
    tariffPercentage: parseFloat(document.getElementById('tariffPercentage').value),
    currency: document.getElementById('currencyCode').value.toUpperCase(),
    exchangeRate: parseFloat(document.getElementById('exchangeRate').value),
    season: document.getElementById('marketSeason').value,
  };

  try {
    const result = await postData('/markets', marketData);
    showMessage('marketMessage', `Market "${result.country}" added successfully!`, 'success');
    event.target.reset();
    await populateDropdowns();
    await refreshAllData();
  } catch (error) {
    showMessage('marketMessage', 'Error adding market. Please try again.', 'error');
  }
}

async function submitLogistics(event) {
  event.preventDefault();

  const logisticsData = {
    productId: document.getElementById('logisticsProductId').value,
    marketId: document.getElementById('logisticsMarketId').value,
    shippingCostPerKg: parseFloat(document.getElementById('shippingCostPerKg').value),
    shippingDays: parseInt(document.getElementById('shippingDays').value),
    transportMode: document.getElementById('transportMode').value,
  };

  try {
    const result = await postData('/logistics', logisticsData);
    showMessage('logisticsMessage', 'Logistics record added successfully!', 'success');
    event.target.reset();
    await refreshAllData();
  } catch (error) {
    showMessage('logisticsMessage', 'Error adding logistics. Please try again.', 'error');
  }
}

function showMessage(elementId, message, type) {
  const element = document.getElementById(elementId);
  element.textContent = message;
  element.className = `message ${type}`;
  setTimeout(() => {
    element.className = 'message';
  }, 4000);
}

// ============ REFRESH ALL DATA ============
async function refreshAllData() {
  await loadDashboard();
  await loadProducts();
  await loadMarkets();
  await loadAnalysis();
  await loadPricing();
  await loadSeasonal();
}

async function refreshDashboard() {
  await loadDashboard();
}

// ============ DASHBOARD ============
async function loadDashboard() {
  try {
    const [products, markets, profits] = await Promise.all([
      fetchData('/products'),
      fetchData('/markets'),
      fetchData('/profit'),
    ]);

    if (products && markets && profits) {
      allProducts = products;
      allMarkets = markets;
      allProfits = profits;

      document.getElementById('totalProducts').textContent = products.length;
      document.getElementById('totalMarkets').textContent = markets.length;

      if (profits && profits.length > 0) {
        // Calculate Total Profit
        const totalProfit = profits.reduce((sum, current) => sum + parseFloat(current.profitPerKg), 0);
        document.getElementById('totalProfit').textContent = `$${totalProfit.toFixed(2)}`;

        const bestProfit = profits.reduce((max, current) =>
          parseFloat(current.profitPerKg) > parseFloat(max.profitPerKg)
            ? current
            : max
        );
        document.getElementById('bestCountry').textContent = bestProfit.country;
        document.getElementById('highestProfit').textContent = `$${bestProfit.profitPerKg}`;

        // Display Top 3 Combinations
        displayTop3Combinations(profits);

        // Display Low Profit Alert
        displayLowProfitAlert(profits);

        // Display Recommendations
        displayRecommendations(profits);
      }

      createProfitByCountryChart(profits, markets);
      createProfitDistributionChart(profits);
      createSeasonalTrendsChart();
    }
  } catch (error) {
    console.error('Error loading dashboard:', error);
  }
}

function displayTop3Combinations(profits) {
  if (!profits || profits.length === 0) return;

  const sortedProfits = [...profits].sort((a, b) => 
    parseFloat(b.profitPerKg) - parseFloat(a.profitPerKg)
  ).slice(0, 3);

  const tbody = document.querySelector('#top3Table tbody');
  tbody.innerHTML = '';

  sortedProfits.forEach((profit, index) => {
    const row = `
      <tr>
        <td><strong>#${index + 1}</strong></td>
        <td>${profit.productName}</td>
        <td>${profit.country}</td>
        <td style="color: #27ae60; font-weight: bold;">$${profit.profitPerKg}</td>
      </tr>
    `;
    tbody.innerHTML += row;
  });
}

function displayLowProfitAlert(profits) {
  if (!profits || profits.length === 0) return;

  const lowProfits = profits.filter(p => parseFloat(p.profitPerKg) < 100).sort((a, b) =>
    parseFloat(a.profitPerKg) - parseFloat(b.profitPerKg)
  ).slice(0, 3); // Show only top 3

  const tbody = document.querySelector('#lowProfitTable tbody');
  tbody.innerHTML = '';

  if (lowProfits.length === 0) {
    tbody.innerHTML = '<tr><td colspan="4" style="text-align: center; color: #27ae60;">✅ All combinations are profitable!</td></tr>';
    return;
  }

  lowProfits.forEach((profit) => {
    const status = parseFloat(profit.profitPerKg) < 50 ? '🔴 Critical' : '🟡 Warning';
    const row = `
      <tr>
        <td>${profit.productName}</td>
        <td>${profit.country}</td>
        <td>$${profit.profitPerKg}</td>
        <td><span class="status-alert">${status}</span></td>
      </tr>
    `;
    tbody.innerHTML += row;
  });
}

function displayRecommendations(profits) {
  const recommendations = [];

  // Sort by profit
  const sortedProfits = [...profits].sort((a, b) => 
    parseFloat(b.profitPerKg) - parseFloat(a.profitPerKg)
  );

  // Get top profit
  if (sortedProfits.length > 0) {
    const topProfit = sortedProfits[0];
    recommendations.push(`✅ <strong class="success-rec">Export NOW:</strong> ${topProfit.productName} → ${topProfit.country} (Highest profit: $${topProfit.profitPerKg}/kg)`);
  }

  // Get low profits
  const lowProfits = profits.filter(p => parseFloat(p.profitPerKg) < 100);
  if (lowProfits.length > 0) {
    const worstProfit = lowProfits[0];
    recommendations.push(`⚠️ <strong class="warning-rec">Review:</strong> ${worstProfit.productName} → ${worstProfit.country} (Low profit: $${worstProfit.profitPerKg}/kg) - Consider higher pricing or skip`);
  }

  // General recommendations
  const avgProfit = profits.reduce((sum, p) => sum + parseFloat(p.profitPerKg), 0) / profits.length;
  recommendations.push(`💡 <span class="info-rec">Average profit per combination: $${avgProfit.toFixed(2)}/kg</span>`);

  const highProfitCount = profits.filter(p => parseFloat(p.profitPerKg) > 150).length;
  if (highProfitCount > 0) {
    recommendations.push(`🎯 <span class="info-rec">${highProfitCount} combinations are highly profitable (>$150/kg) - Focus here!</span>`);
  }

  const html = '<ul>' + recommendations.map(rec => `<li>${rec}</li>`).join('') + '</ul>';
  document.getElementById('recommendationsContent').innerHTML = html;
}

function createProfitByCountryChart(profits, markets) {
  if (!profits || profits.length === 0) return;

  const countryProfits = {};
  profits.forEach((p) => {
    if (!countryProfits[p.country]) {
      countryProfits[p.country] = 0;
    }
    countryProfits[p.country] += parseFloat(p.profitPerKg);
  });

  const ctx = document.getElementById('profitByCountryChart').getContext('2d');

  // Destroy existing chart if it exists
  if (chartInstances.profitByCountry) {
    chartInstances.profitByCountry.destroy();
  }

  chartInstances.profitByCountry = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: Object.keys(countryProfits),
      datasets: [
        {
          label: 'Profit per Country ($)',
          data: Object.values(countryProfits),
          backgroundColor: [
            '#3498db',
            '#2ecc71',
            '#e74c3c',
            '#f39c12',
            '#9b59b6',
            '#1abc9c',
          ],
          borderRadius: 5,
          borderSkipped: false,
        },
      ],
    },
    options: {
      responsive: true,
      plugins: {
        legend: {
          display: true,
          labels: {
            color: '#333',
          },
        },
      },
      scales: {
        y: {
          beginAtZero: true,
        },
      },
    },
  });
}

function createProfitDistributionChart(profits) {
  if (!profits || profits.length === 0) return;

  const countryProfits = {};
  profits.forEach((p) => {
    if (!countryProfits[p.country]) {
      countryProfits[p.country] = 0;
    }
    countryProfits[p.country] += parseFloat(p.profitPerKg);
  });

  const ctx = document.getElementById('profitDistributionChart').getContext('2d');

  // Destroy existing chart if it exists
  if (chartInstances.profitDistribution) {
    chartInstances.profitDistribution.destroy();
  }

  chartInstances.profitDistribution = new Chart(ctx, {
    type: 'pie',
    data: {
      labels: Object.keys(countryProfits),
      datasets: [
        {
          data: Object.values(countryProfits),
          backgroundColor: [
            '#3498db',
            '#2ecc71',
            '#e74c3c',
            '#f39c12',
            '#9b59b6',
            '#1abc9c',
          ],
          borderColor: '#fff',
          borderWidth: 2,
        },
      ],
    },
    options: {
      responsive: true,
      plugins: {
        legend: {
          display: true,
          labels: {
            color: '#333',
          },
        },
      },
    },
  });
}

async function createSeasonalTrendsChart() {
  const seasonal = await fetchData('/seasonal');
  if (!seasonal) return;

  const seasonMatches = {};
  seasonal.forEach((s) => {
    if (!seasonMatches[s.country]) {
      seasonMatches[s.country] = { match: 0, noMatch: 0 };
    }
    if (s.seasonMatch) {
      seasonMatches[s.country].match++;
    } else {
      seasonMatches[s.country].noMatch++;
    }
  });

  const ctx = document.getElementById('seasonalTrendsChart').getContext('2d');

  // Destroy existing chart if it exists
  if (chartInstances.seasonalTrends) {
    chartInstances.seasonalTrends.destroy();
  }

  chartInstances.seasonalTrends = new Chart(ctx, {
    type: 'line',
    data: {
      labels: Object.keys(seasonMatches),
      datasets: [
        {
          label: 'Season Match',
          data: Object.values(seasonMatches).map((s) => s.match),
          borderColor: '#2ecc71',
          backgroundColor: 'rgba(46, 204, 113, 0.1)',
          tension: 0.4,
        },
        {
          label: 'No Season Match',
          data: Object.values(seasonMatches).map((s) => s.noMatch),
          borderColor: '#e74c3c',
          backgroundColor: 'rgba(231, 76, 60, 0.1)',
          tension: 0.4,
        },
      ],
    },
    options: {
      responsive: true,
      plugins: {
        legend: {
          display: true,
          labels: {
            color: '#333',
          },
        },
      },
      scales: {
        y: {
          beginAtZero: true,
        },
      },
    },
  });
}

// ============ PRODUCTS ============
async function loadProducts() {
  const products = await fetchData('/products');
  if (!products) return;

  allProducts = products;
  const tbody = document.getElementById('productsTableBody');
  tbody.innerHTML = '';

  if (products.length === 0) {
    tbody.innerHTML = '<tr><td colspan="6" class="empty-state">No products found. <a href="#" onclick="showAddData()">Add one now</a></td></tr>';
    return;
  }

  products.forEach((product) => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${product.name}</td>
      <td>${product.category}</td>
      <td>$${product.costPerKg}</td>
      <td>${product.harvestSeason}</td>
      <td>${product.productionVolume} ${product.unit}</td>
      <td><button class="action-btn" onclick="viewProductDetails('${product._id}')">View</button></td>
    `;
    tbody.appendChild(row);
  });
}

function viewProductDetails(productId) {
  const product = allProducts.find((p) => p._id === productId);
  if (product) {
    alert(
      `Product: ${product.name}\nCategory: ${product.category}\nCost: $${product.costPerKg}/kg\nSeason: ${product.harvestSeason}\nVolume: ${product.productionVolume} kg`
    );
  }
}

// ============ MARKETS ============
async function loadMarkets() {
  const markets = await fetchData('/markets');
  if (!markets) return;

  allMarkets = markets;
  const tbody = document.getElementById('marketsTableBody');
  tbody.innerHTML = '';

  if (markets.length === 0) {
    tbody.innerHTML = '<tr><td colspan="7" class="empty-state">No markets found. <a href="#" onclick="showAddData()">Add one now</a></td></tr>';
    return;
  }

  markets.forEach((market) => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${market.country}</td>
      <td>${market.demandLevel}</td>
      <td>${market.tariffPercentage}%</td>
      <td>${market.currency}</td>
      <td>${market.exchangeRate.toFixed(2)}</td>
      <td>${market.season}</td>
      <td><button class="action-btn" onclick="viewMarketDetails('${market._id}')">View</button></td>
    `;
    tbody.appendChild(row);
  });
}

function viewMarketDetails(marketId) {
  const market = allMarkets.find((m) => m._id === marketId);
  if (market) {
    alert(
      `Country: ${market.country}\nDemand: ${market.demandLevel}\nTariff: ${market.tariffPercentage}%\nCurrency: ${market.currency}\nExchange Rate: ${market.exchangeRate}\nSeason: ${market.season}`
    );
  }
}

// ============ ANALYSIS ============
async function loadAnalysis() {
  const profits = await fetchData('/profit');
  if (!profits) return;

  allProfits = profits;

  renderProfitsTable(profits);
  displayTop3Profits(profits);
  displayLowProfits(profits);

  // Add search functionality
  const searchInput = document.getElementById('searchInput');
  if (searchInput) {
    searchInput.removeEventListener('input', handleSearch);
    searchInput.addEventListener('input', handleSearch);
  }
}

function handleSearch(e) {
  const filtered = allProfits.filter(
    (p) =>
      p.productName.toLowerCase().includes(e.target.value.toLowerCase()) ||
      p.country.toLowerCase().includes(e.target.value.toLowerCase())
  );
  renderProfitsTable(filtered);
}

function renderProfitsTable(profits) {
  const tbody = document.getElementById('analysisTableBody');
  tbody.innerHTML = '';

  if (profits.length === 0) {
    tbody.innerHTML = '<tr><td colspan="6" class="empty-state">No profit data available</td></tr>';
    return;
  }

  profits.forEach((profit) => {
    const row = document.createElement('tr');
    const marginColor = parseFloat(profit.profitMargin) < 10 ? '#e74c3c' : '#27ae60';
    row.innerHTML = `
      <td>${profit.productName}</td>
      <td>${profit.country}</td>
      <td>$${profit.totalCost}</td>
      <td>$${profit.tariffCost}</td>
      <td>$${profit.profitPerKg}</td>
      <td style="color: ${marginColor}; font-weight: bold;">${profit.profitMargin}%</td>
    `;
    tbody.appendChild(row);
  });
}

function displayTop3Profits(profits) {
  const sorted = [...profits].sort(
    (a, b) => parseFloat(b.profitPerKg) - parseFloat(a.profitPerKg)
  );
  const top3 = sorted.slice(0, 3);

  const container = document.getElementById('top3Profits');
  container.innerHTML = '';

  if (top3.length === 0) {
    container.innerHTML = '<p style="color: white;">No profit data available</p>';
    return;
  }

  top3.forEach((profit, index) => {
    const div = document.createElement('div');
    div.className = 'profit-item';
    div.innerHTML = `
      <strong>🏆 ${index + 1}. ${profit.productName} → ${profit.country}</strong>
      <p>Profit per Kg: <strong>$${profit.profitPerKg}</strong></p>
      <p>Margin: <strong>${profit.profitMargin}%</strong></p>
    `;
    container.appendChild(div);
  });
}

function displayLowProfits(profits) {
  const lowProfits = profits.filter((p) => parseFloat(p.profitMargin) < 10);

  const container = document.getElementById('lowProfits');
  container.innerHTML = '';

  if (lowProfits.length === 0) {
    container.innerHTML = '<p style="color: white;">✅ No low-profit combinations found!</p>';
    return;
  }

  lowProfits.forEach((profit) => {
    const div = document.createElement('div');
    div.className = 'profit-item low';
    div.innerHTML = `
      <strong>⚠️ ${profit.productName} → ${profit.country}</strong>
      <p>Profit per Kg: <strong>$${profit.profitPerKg}</strong></p>
      <p>Margin: <strong>${profit.profitMargin}%</strong></p>
    `;
    container.appendChild(div);
  });
}

// ============ PRICING ============
async function loadPricing() {
  const pricing = await fetchData('/pricing');
  if (!pricing) return;

  allPricingData = pricing;
  const tbody = document.getElementById('pricingTableBody');
  tbody.innerHTML = '';

  if (pricing.length === 0) {
    tbody.innerHTML = '<tr><td colspan="6" class="empty-state">No pricing data available</td></tr>';
    return;
  }

  pricing.forEach((item) => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${item.productName}</td>
      <td>${item.country}</td>
      <td>$${item.costPerKg}</td>
      <td>$${item.suggestedSellingPrice}</td>
      <td>$${item.competitivePrice}</td>
      <td>${item.profitMarginPercentage}%</td>
    `;
    tbody.appendChild(row);
  });
}

// ============ SEASONAL ============
async function loadSeasonal() {
  const seasonal = await fetchData('/seasonal');
  if (!seasonal) return;

  allSeasonalData = seasonal;
  const tbody = document.getElementById('seasonalTableBody');
  tbody.innerHTML = '';

  if (seasonal.length === 0) {
    tbody.innerHTML = '<tr><td colspan="6" class="empty-state">No seasonal data available</td></tr>';
    return;
  }

  seasonal.forEach((item) => {
    const row = document.createElement('tr');
    const matchBadge = item.seasonMatch
      ? '<span class="badge match">✓ Match</span>'
      : '<span class="badge no-match">✗ No Match</span>';

    row.innerHTML = `
      <td>${item.productName}</td>
      <td>${item.harvestSeason}</td>
      <td>${item.country}</td>
      <td>${item.marketSeason}</td>
      <td>${matchBadge}</td>
      <td style="font-size: 12px;">${item.recommendation}</td>
    `;
    tbody.appendChild(row);
  });
}
