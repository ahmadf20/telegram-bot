# Telegram AI Assistant Bot

A simple yet powerful Telegram bot that works as an AI assistant using OpenAI's GPT-4o-mini model. It supports text chat and has vision capabilities to understand images sent by users.

## 🚀 Features

- **AI Text Responses**: Uses OpenAI `gpt-4o-mini` for fast and intelligent replies.
- **Vision Support**: Describe and analyze images sent to the bot.
- **Serverless**: Optimized for deployment as Vercel Functions using Fastify.
- **Webhook Integration**: Simple webhook setup with included scripts.

## 🛠️ Tech Stack

- **Framework**: [Fastify](https://www.fastify.io/)
- **Platform**: [Vercel](https://vercel.com/)
- **API**: [Telegram Bot API](https://core.telegram.org/bots/api)
- **AI**: [OpenAI SDK](https://github.com/openai/openai-node)

## 📋 Prerequisites

1. **Telegram Bot Token**: Create a bot via [@BotFather](https://t.me/botfather) on Telegram.
2. **OpenAI API Key**: Get your API key from the [OpenAI Platform](https://platform.openai.com/).
3. **Vercel Account**: For hosting the bot.

## ⚙️ Setup

1. **Clone the repository**:

   ```bash
   git clone <your-repo-url>
   cd telegram-bot
   ```

2. **Install dependencies**:

   ```bash
   npm install
   ```

3. **Configure Environment Variables**:
   Copy `.env.example` to `.env` and fill in your tokens:
   ```bash
   TELEGRAM_BOT_TOKEN=your_token_here
   OPENAI_API_KEY=your_key_here
   ```

## 🚢 Deployment

### 1. Deploy to Vercel

Deploy the project using the Vercel CLI:

```bash
npx vercel --prod
```

Alternatively, connect your repository to Vercel for automatic deployments.

### 2. Set Webhook

After deployment, you must register your Vercel URL with Telegram. Use the provided script:

**Windows (PowerShell):**

```powershell
$env:VERCEL_URL="https://your-project.vercel.app"; node scripts/set-webhook.js
```

**Mac/Linux:**

```bash
VERCEL_URL=https://your-project.vercel.app node scripts/set-webhook.js
```

## 🔍 Troubleshooting

- **Check Webhook Status**: Run `node scripts/check-webhook.js` to see if Telegram is successfully communicating with your bot.
- **Logs**: Check Vercel logs to debug 500 errors or environment variable issues.
- **ESM Error**: Ensure you are using a Node.js version >= 20 and not mixing CommonJS/ESM improperly.

## 📜 License

ISC
