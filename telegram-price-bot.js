const axios = require('axios');
const TelegramBot = require('node-telegram-bot-api');
const config = require('./config');

// Configuration
const TELEGRAM_BOT_TOKEN = config.TELEGRAM_BOT_TOKEN;

// Validate configuration
if (!TELEGRAM_BOT_TOKEN || TELEGRAM_BOT_TOKEN === 'your_bot_token_here') {
  console.error('❌ Error: TELEGRAM_BOT_TOKEN not set in config.js file');
  console.log('\n📝 How to get your bot token:');
  console.log('   1. Open Telegram and search for @BotFather');
  console.log('   2. Send /newbot and follow the instructions');
  console.log('   3. Copy the token and paste it in config.js file\n');
  process.exit(1);
}

// Initialize Telegram Bot
const bot = new TelegramBot(TELEGRAM_BOT_TOKEN, { polling: true });

// Store latest prices and subscribed users
let ethPrice = null;
let taoPrice = null;
let subscribedUsers = new Set(); // Store chat IDs of users who want updates

console.log('🚀 Starting Telegram Price Bot...\n');
console.log('📊 Bot will send price updates every 15 seconds to subscribed users');
console.log('💬 Users can subscribe by sending /start_updates');
console.log('─'.repeat(50));

// Fetch prices from Binance REST API (same as simple-price-logger.js)
async function fetchPrices() {
  try {
    // Fetch both prices in parallel
    const [ethResponse, taoResponse] = await Promise.all([
      axios.get('https://api.binance.com/api/v3/ticker/price?symbol=ETHUSDT'),
      axios.get('https://api.binance.com/api/v3/ticker/price?symbol=TAOUSDT')
    ]);
    
    ethPrice = parseFloat(ethResponse.data.price);
    taoPrice = parseFloat(taoResponse.data.price);
    return true;
  } catch (error) {
    console.error('❌ Error fetching prices:', error.message);
    return false;
  }
}

// Fetch and send price update to all subscribed users
async function fetchAndSendUpdate() {
  // Fetch latest prices
  const success = await fetchPrices();
  
  if (!success || !ethPrice || !taoPrice) {
    console.log('⏳ Waiting for price data...');
    return;
  }

  if (subscribedUsers.size === 0) {
    return; // No one is subscribed
  }

  const ethTaoRate = (ethPrice / taoPrice).toFixed(4);
  const taoEthRate = (taoPrice / ethPrice).toFixed(4);
  const timestamp = new Date().toLocaleTimeString();

  // Format message like simple-price-logger
  const message = `
📊 *Price Update*

⏰ ${timestamp}

💎 *ETH Price:* $${ethPrice.toFixed(2)}
🔷 *TAO Price:* $${taoPrice.toFixed(2)}

📈 *Exchange Rates*
ETH/TAO: ${ethTaoRate} (1 ETH = ${ethTaoRate} TAO)
TAO/ETH: ${taoEthRate} (1 TAO = ${taoEthRate} ETH)
`;

  // Send to all subscribed users
  let successCount = 0;
  for (const chatId of subscribedUsers) {
    try {
      await bot.sendMessage(chatId, message, { parse_mode: 'Markdown' });
      successCount++;
    } catch (error) {
      console.error(`❌ Error sending to ${chatId}:`, error.message);
      // Remove users who blocked the bot
      if (error.response && error.response.statusCode === 403) {
        subscribedUsers.delete(chatId);
        console.log(`   Removed ${chatId} from subscribers (blocked bot)`);
      }
    }
  }
  
  if (successCount > 0) {
    console.log(`✅ [${timestamp}] Price update sent to ${successCount} user(s)`);
    console.log(`   ETH: $${ethPrice.toFixed(2)} | TAO: $${taoPrice.toFixed(2)} | Rate: ${ethTaoRate}`);
  }
}

// Bot commands
bot.onText(/\/start/, (msg) => {
  const chatId = msg.chat.id;
  bot.sendMessage(
    chatId,
    '👋 Welcome to Crypto Price Bot!\n\n' +
    'Commands:\n' +
    '/price - Get current prices\n' +
    '/startupdates - Start automatic updates (every 15s)\n' +
    '/stopupdates - Stop automatic updates\n' +
    '/help - Show this message'
  );
});

bot.onText(/\/price/, async (msg) => {
  const chatId = msg.chat.id;
  await fetchPrices();
  
  if (ethPrice && taoPrice) {
    const ethTaoRate = (ethPrice / taoPrice).toFixed(4);
    const taoEthRate = (taoPrice / ethPrice).toFixed(4);
    const message = `
💰 *Current Prices*

💎 ETH: $${ethPrice.toFixed(2)}
🔷 TAO: $${taoPrice.toFixed(2)}
📊 ETH/TAO: ${ethTaoRate}
📊 TAO/ETH: ${taoEthRate}
    `;
    bot.sendMessage(chatId, message, { parse_mode: 'Markdown' });
  } else {
    bot.sendMessage(chatId, '❌ Unable to fetch prices. Please try again.');
  }
});

bot.onText(/\/startupdates/, (msg) => {
  const chatId = msg.chat.id;
  const username = msg.from.username || msg.from.first_name || 'User';
  
  if (!subscribedUsers.has(chatId)) {
    subscribedUsers.add(chatId);
    bot.sendMessage(chatId, '✅ Automatic price updates started! You\'ll receive updates every 15 seconds.');
    console.log(`✅ ${username} (${chatId}) subscribed to updates. Total subscribers: ${subscribedUsers.size}`);
  } else {
    bot.sendMessage(chatId, '⚠️ You are already subscribed to automatic updates.');
  }
});

bot.onText(/\/stopupdates/, (msg) => {
  const chatId = msg.chat.id;
  const username = msg.from.username || msg.from.first_name || 'User';
  
  if (subscribedUsers.has(chatId)) {
    subscribedUsers.delete(chatId);
    bot.sendMessage(chatId, '⏸️ Automatic price updates stopped.');
    console.log(`⏸️ ${username} (${chatId}) unsubscribed. Total subscribers: ${subscribedUsers.size}`);
  } else {
    bot.sendMessage(chatId, '⚠️ You are not subscribed to automatic updates.');
  }
});

bot.onText(/\/help/, (msg) => {
  const chatId = msg.chat.id;
  bot.sendMessage(
    chatId,
    '🤖 *Crypto Price Bot Help*\n\n' +
    '*Available Commands:*\n' +
    '/price - Get current ETH and TAO prices\n' +
    '/start_updates - Start automatic updates every 15s\n' +
    '/stop_updates - Stop automatic updates\n' +
    '/help - Show this help message\n\n' +
    '*Features:*\n' +
    '• Real-time price monitoring\n' +
    '• ETH/TAO exchange rates\n' +
    '• Automatic updates every 15 seconds',
    { parse_mode: 'Markdown' }
  );
});

// Initial fetch and send
fetchAndSendUpdate();

// Fetch and send price updates every 15 seconds to all subscribed users
setInterval(() => {
  fetchAndSendUpdate();
}, 15000);

// Handle errors
bot.on('polling_error', (error) => {
  console.error('❌ Polling error:', error.message);
});

// Handle shutdown
process.on('SIGINT', () => {
  console.log('\n\n👋 Shutting down bot...');
  bot.stopPolling();
  process.exit(0);
});

console.log('\n✅ Bot is ready! Send /start to your bot on Telegram to begin.\n');

