# Giftora AI - AI-Powered Gift Recommendations

> Find the perfect gift in seconds with AI-powered recommendations

## Features

- **Single-page experience** - Everything on one screen, unlike competitors
- **Instant AI recommendations** - Get 5 personalized gift ideas in seconds
- **Shareable results** - Beautiful card for sharing your gift finds
- **Amazon integration** - Direct links to find gifts on Amazon
- **Premium design** - Warm gradient, modern UI, fully responsive
- **No signup required** - Just use it instantly

## Setup Instructions

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**

   Create a `.env.local` file in the root directory:
   ```
   GEMINI_API_KEY=your_gemini_api_key_here
   ```

   Get your Gemini API key from: https://aistudio.google.com/app/apikey

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import the repository in Vercel
3. Add environment variable: `GEMINI_API_KEY`
4. Deploy!

## Tech Stack

- **Next.js 13** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **shadcn/ui** - UI components
- **Gemini API** - AI-powered recommendations
- **Lucide React** - Icons

## How It Works

1. User fills out a simple 4-field form about the gift recipient
2. AI (Gemini 2.0 Flash) generates 5 personalized gift recommendations
3. Each gift includes a name, reason, price range, and Amazon link
4. User can share results or try again with different inputs

## Competitive Advantages

- ✅ Single-page experience (competitors use 3+ pages)
- ✅ Instant, reliable results
- ✅ Shareable result cards for virality
- ✅ Premium, warm design
- ✅ No signup friction

## License

MIT
