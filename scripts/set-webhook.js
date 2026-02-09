require("dotenv").config();

const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const VERCEL_URL = process.env.VERCEL_URL; // Or manually set your domain

if (!BOT_TOKEN) {
  console.error("Error: TELEGRAM_BOT_TOKEN is not set in .env");
  process.exit(1);
}

if (!VERCEL_URL) {
  console.error(
    "Error: VERCEL_URL is not set. Please provide the deployed URL.",
  );
  console.log(
    "Usage: VERCEL_URL=https://your-project.vercel.app node scripts/set-webhook.js",
  );
  process.exit(1);
}

const WEBHOOK_URL = `${VERCEL_URL}/api/webhook`;

async function setWebhook() {
  const url = `https://api.telegram.org/bot${BOT_TOKEN}/setWebhook?url=${WEBHOOK_URL}`;

  console.log(`Setting webhook to: ${WEBHOOK_URL}`);

  try {
    const response = await fetch(url);
    const data = await response.json();
    console.log("Response:", data);
  } catch (error) {
    console.error("Error setting webhook:", error);
  }
}

setWebhook();
