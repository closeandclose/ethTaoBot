# Telegram Price Bot Setup Guide 🤖

Get ETH and TAO price updates sent directly to your Telegram!

## 📋 Prerequisites

- A Telegram account
- Node.js installed

## 🚀 Quick Setup (5 minutes)

### Step 1: Create Your Telegram Bot

1. Open Telegram and search for **@BotFather**
2. Send `/newbot` command
3. Choose a name for your bot (e.g., "My Crypto Price Bot")
4. Choose a username for your bot (must end in 'bot', e.g., "my_crypto_price_bot")
5. **Copy the bot token** (looks like: `1234567890:ABCdefGHIjklMNOpqrsTUVwxyz`)

### Step 2: Get Your Chat ID

1. Open Telegram and search for **@userinfobot**
2. Send `/start` command
3. **Copy your ID** (it's a number like: `123456789`)

### Step 3: Configure the Bot

1. Open the `config.js` file in your project
2. Replace the values:

```javascript
module.exports = {
  TELEGRAM_BOT_TOKEN: '1234567890:ABCdefGHIjklMNOpqrsTUVwxyz',
  TELEGRAM_CHAT_ID: '123456789',
  FETCH_INTERVAL: 2000,
  UPDATE_INTERVAL: 10000
};
```

### Step 4: Install Dependencies

```bash
npm install
```

### Step 5: Run the Bot

```bash
npm run telegram
```

You should see:
```
🚀 Starting Telegram Price Bot...
📊 Bot will send price updates every 10 seconds
✅ Bot is ready! Send /start to your bot on Telegram to begin.
```

### Step 6: Start Using the Bot

1. Open Telegram and find your bot (search for the username you created)
2. Send `/start` to see available commands
3. Send `/start_updates` to begin receiving price updates every 10 seconds!

## 💬 Bot Commands

| Command | Description |
|---------|-------------|
| `/start` | Welcome message and command list |
| `/price` | Get current ETH and TAO prices (one-time) |
| `/start_updates` | Start automatic updates every 10 seconds |
| `/stop_updates` | Stop automatic updates |
| `/help` | Show help message |

## 📱 Example Message

When you run `/start_updates`, you'll receive messages like this every 10 seconds:

```
🔔 Crypto Price Update

⏰ 11/12/2025, 10:30:45 AM

💎 Ethereum (ETH)
Price: $3432.44

🔷 Bittensor (TAO)
Price: $361.68

📊 Exchange Rates
1 ETH = 9.4923 TAO
1 TAO = 0.1053 ETH

━━━━━━━━━━━━━━━━━━━━
```

## 🎯 Usage Scenarios

### Scenario 1: Get Price on Demand
```
You: /price
Bot: 💰 Current Prices
     💎 ETH: $3432.44
     🔷 TAO: $361.68
     📊 ETH/TAO: 9.4923
```

### Scenario 2: Automatic Updates
```
You: /start_updates
Bot: ✅ Automatic price updates started!
     [Bot sends updates every 10 seconds]

You: /stop_updates
Bot: ⏸️ Automatic price updates stopped.
```

## 🔧 Troubleshooting

### "Error: TELEGRAM_BOT_TOKEN not set"
- Make sure you edited the `config.js` file
- Check that you pasted the correct bot token from @BotFather
- Token MUST have quotes around it in config.js

### "Error: 401 Unauthorized"
- Your bot token is incorrect
- Get a new token from @BotFather using `/token` command

### "Bot doesn't respond"
- Make sure the bot is running (`npm run telegram`)
- Check that you started a chat with your bot on Telegram
- Try sending `/start` command first

### "Wrong chat ID"
- Make sure you got your chat ID from @userinfobot
- Chat ID should be in quotes in config.js
- Use YOUR personal chat ID, not the bot's ID

## 🛡️ Security Tips

⚠️ **Important**: Keep your `config.js` file secure!

- Never share your bot token
- Never commit `config.js` with real tokens to git
- Consider adding `config.js` to `.gitignore` if using version control

## 🌟 Features

✅ Real-time price updates from Binance  
✅ Updates every 2 seconds (displayed every 10s)  
✅ ETH/TAO exchange rate calculation  
✅ Interactive commands  
✅ Start/stop updates on demand  
✅ Beautiful formatted messages with emojis  
✅ Error handling and reconnection  

## 📂 Project Structure

```
wtao_pool/
├── config.js                 # Your bot token and chat ID (KEEP SECRET!)
├── telegram-price-bot.js     # Main Telegram bot script
├── simple-price-logger.js    # Console logger (alternative)
├── package.json              # Dependencies
└── TELEGRAM-SETUP.md         # This file
```

## 🎮 Advanced Usage

### Run in Background (Windows PowerShell)

```powershell
Start-Process node -ArgumentList "telegram-price-bot.js" -WindowStyle Hidden
```

### Run in Background (Linux/Mac)

```bash
nohup npm run telegram &
```

### Stop Background Process

```bash
# Find the process
ps aux | grep telegram-price-bot

# Kill it
kill <process_id>
```

## 📞 Support

If you have issues:
1. Check the console output for error messages
2. Verify your bot token and chat ID
3. Make sure the bot is running
4. Try restarting the bot

## 🎉 Success!

Once set up, you'll receive price updates directly in Telegram! You can:
- Monitor prices while away from your computer
- Get notifications on your phone
- Share the bot with friends (they need their own chat ID)

Happy trading! 🚀

