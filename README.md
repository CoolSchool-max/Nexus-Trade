# Nexus Trade - Crypto Trading Simulator

A sophisticated cryptocurrency trading simulator with GitHub OAuth authentication. Practice trading with virtual funds in a clean, minimal interface.

## Features

- 🔐 **GitHub OAuth Authentication**
- 💰 **$100,000 Starting Balance**
- 📊 **Real-time Price Simulation** for 8 major cryptocurrencies
- 📈 **Buy & Sell Trading** with realistic 0.1% fees
- 💼 **Portfolio Tracking** with profit/loss calculations
- 📱 **Fully Responsive** design
- 💾 **LocalStorage Persistence** for your trades

## Tech Stack

- Pure HTML5, CSS3, and Vanilla JavaScript
- No frameworks or build tools required
- GitHub OAuth for authentication
- Vercel for deployment

## Setup Instructions

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd nexus-trade
```

### 2. Set Up GitHub OAuth App

1. Go to [GitHub Developer Settings](https://github.com/settings/developers)
2. Click "New OAuth App"
3. Fill in the details:
   - **Application name**: Nexus Trade
   - **Homepage URL**: `https://your-domain.vercel.app`
   - **Authorization callback URL**: `https://your-domain.vercel.app`
4. Click "Register application"
5. Copy your **Client ID** and generate a **Client Secret**

### 3. Configure Environment Variables

Create a `.env` file in the root directory (copy from `.env.example`):

```bash
cp .env.example .env
```

Edit `.env` with your GitHub OAuth credentials:

```env
GITHUB_CLIENT_ID=your_github_client_id_here
GITHUB_CLIENT_SECRET=your_github_client_secret_here
GITHUB_REDIRECT_URI=https://your-domain.vercel.app
```

### 4. Deploy to Vercel

#### Option A: Using Vercel CLI

```bash
# Install Vercel CLI globally
npm install -g vercel

# Login to Vercel
vercel login

# Deploy
vercel
```

#### Option B: Using Vercel Dashboard

1. Go to [vercel.com](https://vercel.com)
2. Click "New Project"
3. Import your Git repository
4. Add environment variables in the Vercel dashboard:
   - Go to Settings > Environment Variables
   - Add `GITHUB_CLIENT_ID`
   - Add `GITHUB_CLIENT_SECRET`
   - Add `GITHUB_REDIRECT_URI`
5. Deploy!

### 5. Update GitHub OAuth Callback URL

After deployment, update your GitHub OAuth app's callback URL:

1. Go to your GitHub OAuth app settings
2. Update the **Authorization callback URL** to your Vercel deployment URL
3. Save changes

## Local Development

To run locally:

1. Open `index.html` in your browser
2. The app will work in demo mode (simulated login) without GitHub OAuth
3. For full OAuth functionality, you'll need to run a local server:

```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx http-server
```

Then visit `http://localhost:8000`

## File Structure

```
nexus-trade/
├── index.html          # Main HTML file
├── styles.css          # All CSS styles
├── script.js           # All JavaScript logic
├── api/
│   └── auth/
│       └── github.js   # GitHub OAuth API endpoint
├── vercel.json         # Vercel configuration
├── .env.example        # Environment variables template
└── README.md           # This file
```

## How It Works

### Authentication Flow

1. User clicks "Continue with GitHub"
2. Redirects to GitHub OAuth authorization
3. GitHub redirects back with authorization code
4. Backend exchanges code for access token
5. Backend fetches user data from GitHub API
6. User is logged in and session is created

### Trading Features

- **Buy/Sell**: Trade with virtual USD for cryptocurrencies
- **Portfolio**: Track all your holdings in real-time
- **Price Simulation**: Prices update every 3 seconds
- **Transaction Fees**: 0.1% fee on all trades
- **Quick Amounts**: 25%, 50%, 75%, 100% buttons for easy trading

## Cryptocurrencies Available

- Bitcoin (BTC)
- Ethereum (ETH)
- Binance Coin (BNB)
- Solana (SOL)
- Cardano (ADA)
- Ripple (XRP)
- Polkadot (DOT)
- Polygon (MATIC)

## Security Notes

- Never commit `.env` file to version control
- Keep your GitHub Client Secret secure
- Use environment variables in Vercel for production
- This is a demo app - don't use for real trading!

## Demo Mode

If you want to skip GitHub OAuth setup, the app will automatically work in demo mode:
- Just open `index.html` in a browser
- Click "Continue with GitHub" and it will simulate a login
- All features work the same way

## Customization

### Change Starting Balance

Edit `script.js`:

```javascript
let userData = {
    name: 'Trader',
    cash: 100000,  // Change this value
    portfolio: {},
    trades: []
};
```

### Add More Cryptocurrencies

Edit the `cryptoData` array in `script.js`:

```javascript
const cryptoData = [
    { symbol: 'NEW', name: 'New Coin', price: 10.00, change: 0, volume: '1B', color: '#color', icon: 'N' },
    // ... existing coins
];
```

### Customize Colors

Edit CSS variables in `styles.css`:

```css
:root {
    --accent: #0a2540;  /* Change to your brand color */
    --success: #00d4aa;
    --danger: #ff6b6b;
}
```

## License

MIT License - feel free to use this for learning and personal projects!

## Support

For issues or questions, please open an issue on GitHub.

---

**Educational purposes only** • This is a practice trading simulator with virtual currency
