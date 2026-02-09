require("dotenv").config();

const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;

if (!BOT_TOKEN) {
  console.error("Error: TELEGRAM_BOT_TOKEN is not set in .env");
  process.exit(1);
}

async function checkWebhook() {
  const url = `https://api.telegram.org/bot${BOT_TOKEN}/getWebhookInfo`;

  console.log(`Checking webhook status...`);

  try {
    const response = await fetch(url);
    const data = await response.json();
    console.log("Current Webhook Status:", JSON.stringify(data, null, 2));
  } catch (error) {
    console.error("Error getting webhook info:", error);
  }
}

checkWebhook();
