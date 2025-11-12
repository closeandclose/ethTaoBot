const axios = require('axios');

console.log('🚀 Starting Real-Time Price Monitor...\n');
console.log('📊 Using Binance REST API (polling every 2 seconds)');
console.log('📝 Logging prices every 10 seconds\n');

let ethPrice = null;
let taoPrice = null;
let logCount = 0;

// Fetch prices from Binance REST API
async function fetchPrices() {
  try {
    // Fetch both prices in parallel
    const [ethResponse, taoResponse] = await Promise.all([
      axios.get('https://api.binance.com/api/v3/ticker/price?symbol=ETHUSDT'),
      axios.get('https://api.binance.com/api/v3/ticker/price?symbol=TAOUSDT')
    ]);
    
    ethPrice = parseFloat(ethResponse.data.price);
    taoPrice = parseFloat(taoResponse.data.price);
  } catch (error) {
    console.error('❌ Error fetching prices:', error.message);
  }
}

// Initial fetch
fetchPrices();

// Fetch prices every 10 seconds (near real-time)
setInterval(fetchPrices, 10000);

// Log prices every 10 seconds
setInterval(() => {
  if (ethPrice && taoPrice) {
    const ethTaoRate = (ethPrice / taoPrice).toFixed(4);
    const taoEthRate = (taoPrice / ethPrice).toFixed(4);
    const timestamp = new Date().toLocaleTimeString();
    
    console.log(`[${timestamp}]`);
    console.log(`  ETH Price:    $${ethPrice.toFixed(2)}`);
    console.log(`  TAO Price:    $${taoPrice.toFixed(2)}`);
    console.log(`  ETH/TAO Rate: ${ethTaoRate} (1 ETH = ${ethTaoRate} TAO)`);
    console.log(`  TAO/ETH Rate: ${taoEthRate} (1 TAO = ${taoEthRate} ETH)`);
    console.log('');
  } else {
    console.log('⏳ Waiting for price data...');
  }
}, 10000);

// Handle Ctrl+C
process.on('SIGINT', () => {
  console.log('\n👋 Shutting down...');
  process.exit(0);
});

