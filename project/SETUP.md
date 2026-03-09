# Giftora AI - Setup Guide

## Quick Start (2 minutes)

### 1. Get Your Gemini API Key

1. Visit https://aistudio.google.com/app/apikey
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy the key

### 2. Configure Environment Variables

Edit the `.env.local` file in the root directory:

```bash
GEMINI_API_KEY=your_actual_api_key_here
```

Replace `your_actual_api_key_here` with your real Gemini API key from step 1.

### 3. Install & Run

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open http://localhost:3000 in your browser. That's it!

## How to Use

1. Fill out the 4-field form:
   - Who the gift is for
   - The occasion
   - Their interests & personality
   - Your budget

2. Click "Find Perfect Gifts ✨"

3. Get 5 AI-powered gift recommendations instantly

4. Click "Find on Amazon" to shop for any gift

5. Share your results with the "Copy & Share" button

## Deploy to Vercel

1. Push your code to GitHub

2. Go to https://vercel.com and import your repository

3. Add environment variable:
   - Key: `GEMINI_API_KEY`
   - Value: Your Gemini API key

4. Click Deploy

Your app will be live in under 2 minutes!

## Troubleshooting

### "API key not configured" error
- Make sure your `.env.local` file exists in the root directory
- Verify the API key is correct (no extra spaces)
- Restart the dev server after adding the key

### Build errors
```bash
rm -rf .next node_modules
npm install
npm run build
```

### Gemini API rate limits
- Free tier: 15 requests per minute
- If you hit limits, wait 60 seconds or upgrade your API plan

## Tech Stack

- Next.js 13 (App Router)
- TypeScript
- Tailwind CSS + shadcn/ui
- Gemini 2.0 Flash API
- Lucide React Icons

## Features

✅ Single-page experience
✅ Instant AI recommendations
✅ Beautiful, responsive design
✅ Shareable results
✅ No signup required
✅ Amazon integration
✅ Mobile-first design

## Competitive Advantages

We beat giftmatch.app by being:
- **Faster**: Everything on one page
- **Simpler**: No complex navigation
- **More viral**: Shareable result cards
- **Better design**: Premium, warm aesthetic
- **More reliable**: No broken features

## Support

Questions? Issues? Create an issue on GitHub or reach out to the team.

Enjoy building with Giftora AI! 🎁
