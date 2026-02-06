// Configuration - GitHub OAuth
const GITHUB_CONFIG = {
    clientId: process.env.GITHUB_CLIENT_ID || '',
    redirectUri: process.env.GITHUB_REDIRECT_URI || window.location.origin,
    scope: 'read:user'
};

// Mock crypto data
const cryptoData = [
    { symbol: 'BTC', name: 'Bitcoin', price: 45234.56, change: 2.34, volume: '28.4B', color: '#f7931a', icon: '₿' },
    { symbol: 'ETH', name: 'Ethereum', price: 2845.67, change: -1.23, volume: '15.2B', color: '#627eea', icon: 'Ξ' },
    { symbol: 'BNB', name: 'Binance Coin', price: 312.45, change: 3.45, volume: '2.1B', color: '#f3ba2f', icon: 'B' },
    { symbol: 'SOL', name: 'Solana', price: 98.76, change: 5.67, volume: '1.8B', color: '#00ffa3', icon: 'S' },
    { symbol: 'ADA', name: 'Cardano', price: 0.534, change: -2.11, volume: '987M', color: '#0033ad', icon: '₳' },
    { symbol: 'XRP', name: 'Ripple', price: 0.678, change: 1.89, volume: '1.5B', color: '#23292f', icon: 'X' },
    { symbol: 'DOT', name: 'Polkadot', price: 7.23, change: -0.45, volume: '567M', color: '#e6007a', icon: 'D' },
    { symbol: 'MATIC', name: 'Polygon', price: 0.891, change: 4.23, volume: '432M', color: '#8247e5', icon: 'M' }
];

// State management
let selectedCrypto = cryptoData[0];
let tradeMode = 'buy';
let userData = {
    name: 'Trader',
    cash: 100000,
    portfolio: {},
    trades: []
};

// Initialize app on page load
document.addEventListener('DOMContentLoaded', () => {
    checkAuthStatus();
    startPriceSimulation();
});

// Check if user is authenticated
function checkAuthStatus() {
    const urlParams = new URLSearchParams(window.location.search);
    const code = urlParams.get('code');
    
    if (code) {
        // Exchange code for access token (would be done server-side in production)
        handleGitHubCallback(code);
    }
    
    // Check for existing session
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
        userData = JSON.parse(savedUser);
        showApp();
    }
}

// GitHub OAuth login
function loginWithGithub() {
    if (!GITHUB_CONFIG.clientId) {
        // If no GitHub client ID, simulate login for demo purposes
        simulateLogin();
        return;
    }
    
    const authUrl = `https://github.com/login/oauth/authorize?client_id=${GITHUB_CONFIG.clientId}&redirect_uri=${GITHUB_CONFIG.redirectUri}&scope=${GITHUB_CONFIG.scope}`;
    window.location.href = authUrl;
}

// Handle GitHub OAuth callback
function handleGitHubCallback(code) {
    // In production, this would be handled by your backend
    // For now, we'll simulate it
    fetch('/api/auth/github', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ code })
    })
    .then(response => response.json())
    .then(data => {
        if (data.user) {
            userData.name = data.user.login;
            localStorage.setItem('user', JSON.stringify(userData));
            showApp();
        }
    })
    .catch(error => {
        console.error('GitHub auth error:', error);
        simulateLogin();
    });
}

// Simulate login for demo purposes
function simulateLogin() {
    showToast('Logged in successfully!', 'success');
    
    setTimeout(() => {
        userData.name = 'CryptoTrader' + Math.floor(Math.random() * 1000);
        localStorage.setItem('user', JSON.stringify(userData));
        showApp();
    }, 1000);
}

// Show main app
function showApp() {
    document.getElementById('loginScreen').style.display = 'none';
    document.getElementById('appContainer').style.display = 'block';
    
    document.getElementById('userName').textContent = userData.name;
    document.getElementById('userAvatar').textContent = userData.name[0].toUpperCase();
    
    renderMarketList();
    updateStats();
    updatePortfolio();
    updateSelectedCoinDisplay();
    
    // Add event listener for trade amount input
    const tradeAmountInput = document.getElementById('tradeAmount');
    if (tradeAmountInput) {
        tradeAmountInput.addEventListener('input', updateTradeSummary);
    }
}

// Start price simulation
function startPriceSimulation() {
    setInterval(() => {
        cryptoData.forEach(coin => {
            const changePercent = (Math.random() - 0.5) * 0.5;
            coin.price = coin.price * (1 + changePercent / 100);
            coin.change = coin.change + (Math.random() - 0.5) * 0.2;
        });
        
        if (document.getElementById('appContainer').style.display === 'block') {
            renderMarketList();
            updateSelectedCoinPrice();
            updatePortfolio();
        }
    }, 3000);
}

// Render market list
function renderMarketList() {
    const marketList = document.getElementById('marketList');
    if (!marketList) return;
    
    marketList.innerHTML = cryptoData.map(coin => `
        <div class="market-item ${coin.symbol === selectedCrypto.symbol ? 'selected' : ''}" onclick="selectCrypto('${coin.symbol}')">
            <div class="coin-info">
                <div class="coin-icon" style="background: ${coin.color}">
                    ${coin.icon}
                </div>
                <div class="coin-name">
                    <div class="coin-symbol">${coin.symbol}</div>
                    <div class="coin-full-name">${coin.name}</div>
                </div>
            </div>
            <div class="price">$${formatPrice(coin.price)}</div>
            <div class="change ${coin.change >= 0 ? 'positive' : 'negative'}">
                ${coin.change >= 0 ? '+' : ''}${coin.change.toFixed(2)}%
            </div>
            <div class="volume">${coin.volume}</div>
            <div></div>
        </div>
    `).join('');
}

// Select cryptocurrency
function selectCrypto(symbol) {
    selectedCrypto = cryptoData.find(c => c.symbol === symbol);
    renderMarketList();
    updateSelectedCoinDisplay();
    updateTradeSummary();
}

// Update selected coin display
function updateSelectedCoinDisplay() {
    const nameEl = document.getElementById('selectedCoinName');
    const priceEl = document.getElementById('selectedCoinPrice');
    const buttonEl = document.getElementById('tradeButtonText');
    
    if (nameEl) nameEl.textContent = selectedCrypto.name;
    if (priceEl) priceEl.textContent = `$${formatPrice(selectedCrypto.price)}`;
    if (buttonEl) buttonEl.textContent = `${tradeMode === 'buy' ? 'Buy' : 'Sell'} ${selectedCrypto.name}`;
}

// Update selected coin price
function updateSelectedCoinPrice() {
    const priceEl = document.getElementById('selectedCoinPrice');
    if (priceEl) {
        priceEl.textContent = `$${formatPrice(selectedCrypto.price)}`;
        updateTradeSummary();
    }
}

// Switch trade tab
function switchTab(mode) {
    tradeMode = mode;
    
    document.querySelectorAll('.trade-tab').forEach(tab => {
        tab.classList.toggle('active', tab.dataset.tab === mode);
    });
    
    const button = document.getElementById('tradeButton');
    button.classList.remove('buy', 'sell');
    button.classList.add(mode);
    
    updateSelectedCoinDisplay();
    updateTradeSummary();
}

// Set quick amount
function setQuickAmount(percentage) {
    let maxAmount;
    if (tradeMode === 'buy') {
        maxAmount = userData.cash;
    } else {
        const holding = userData.portfolio[selectedCrypto.symbol] || 0;
        maxAmount = holding * selectedCrypto.price;
    }
    
    document.getElementById('tradeAmount').value = (maxAmount * percentage).toFixed(2);
    updateTradeSummary();
}

// Update trade summary
function updateTradeSummary() {
    const amountInput = document.getElementById('tradeAmount');
    const amount = parseFloat(amountInput?.value) || 0;
    const price = selectedCrypto.price;
    const quantity = amount / price;
    const fee = amount * 0.001;
    const total = amount + fee;

    const quantityEl = document.getElementById('tradeQuantity');
    const feeEl = document.getElementById('tradeFee');
    const totalEl = document.getElementById('tradeTotal');

    if (quantityEl) quantityEl.textContent = `${quantity.toFixed(8)} ${selectedCrypto.symbol}`;
    if (feeEl) feeEl.textContent = `$${fee.toFixed(2)}`;
    if (totalEl) totalEl.textContent = `$${total.toFixed(2)}`;
}

// Execute trade
function executeTrade() {
    const amount = parseFloat(document.getElementById('tradeAmount').value) || 0;
    
    if (amount <= 0) {
        showToast('Please enter a valid amount', 'error');
        return;
    }

    const fee = amount * 0.001;
    const total = amount + fee;
    const quantity = amount / selectedCrypto.price;

    if (tradeMode === 'buy') {
        if (total > userData.cash) {
            showToast('Insufficient funds', 'error');
            return;
        }

        userData.cash -= total;
        userData.portfolio[selectedCrypto.symbol] = (userData.portfolio[selectedCrypto.symbol] || 0) + quantity;
        
        showToast(`Bought ${quantity.toFixed(8)} ${selectedCrypto.symbol}`, 'success');
    } else {
        const holding = userData.portfolio[selectedCrypto.symbol] || 0;
        
        if (quantity > holding) {
            showToast('Insufficient holdings', 'error');
            return;
        }

        userData.cash += amount - fee;
        userData.portfolio[selectedCrypto.symbol] = holding - quantity;
        
        if (userData.portfolio[selectedCrypto.symbol] < 0.00000001) {
            delete userData.portfolio[selectedCrypto.symbol];
        }
        
        showToast(`Sold ${quantity.toFixed(8)} ${selectedCrypto.symbol}`, 'success');
    }

    userData.trades.push({
        type: tradeMode,
        symbol: selectedCrypto.symbol,
        amount,
        quantity,
        price: selectedCrypto.price,
        timestamp: Date.now()
    });

    // Save to localStorage
    localStorage.setItem('user', JSON.stringify(userData));

    document.getElementById('tradeAmount').value = '';
    updateStats();
    updatePortfolio();
    updateTradeSummary();
}

// Update statistics
function updateStats() {
    const totalTradesEl = document.getElementById('totalTrades');
    const availableCashEl = document.getElementById('availableCash');
    const portfolioValueEl = document.getElementById('portfolioValue');
    const profitLossEl = document.getElementById('profitLoss');
    const profitChangeEl = document.getElementById('profitChange');

    if (totalTradesEl) totalTradesEl.textContent = userData.trades.length;
    if (availableCashEl) availableCashEl.textContent = `$${formatPrice(userData.cash)}`;
    
    let portfolioValue = userData.cash;
    Object.keys(userData.portfolio).forEach(symbol => {
        const coin = cryptoData.find(c => c.symbol === symbol);
        if (coin) {
            portfolioValue += userData.portfolio[symbol] * coin.price;
        }
    });

    const profit = portfolioValue - 100000;
    const profitPercent = (profit / 100000) * 100;

    if (portfolioValueEl) portfolioValueEl.textContent = `$${formatPrice(portfolioValue)}`;
    if (profitLossEl) profitLossEl.textContent = `$${formatPrice(profit)}`;
    
    if (profitChangeEl) {
        profitChangeEl.textContent = `${profit >= 0 ? '+' : ''}${profitPercent.toFixed(2)}%`;
        profitChangeEl.className = `stat-change ${profit >= 0 ? 'positive' : 'negative'}`;
    }
}

// Update portfolio display
function updatePortfolio() {
    const portfolioList = document.getElementById('portfolioList');
    if (!portfolioList) return;

    const holdings = Object.keys(userData.portfolio);

    if (holdings.length === 0) {
        portfolioList.innerHTML = '<div style="text-align: center; color: var(--text-tertiary); padding: 2rem; font-size: 0.9rem;">No holdings yet</div>';
        return;
    }

    portfolioList.innerHTML = holdings.map(symbol => {
        const coin = cryptoData.find(c => c.symbol === symbol);
        if (!coin) return '';

        const quantity = userData.portfolio[symbol];
        const value = quantity * coin.price;
        
        return `
            <div class="portfolio-item">
                <div class="portfolio-coin">
                    <div class="portfolio-coin-icon" style="background: ${coin.color}">
                        ${coin.icon}
                    </div>
                    <div class="portfolio-details">
                        <div class="portfolio-amount">${quantity.toFixed(8)} ${symbol}</div>
                        <div class="portfolio-value">$${formatPrice(value)}</div>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

// Show toast notification
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    if (!toast) return;

    toast.textContent = message;
    toast.className = `toast ${type} show`;
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Format price
function formatPrice(price) {
    return price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

// Logout function
function logout() {
    localStorage.removeItem('user');
    location.reload();
}
