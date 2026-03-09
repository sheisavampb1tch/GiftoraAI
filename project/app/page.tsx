'use client';

import { useState, FormEvent } from 'react';
import { Gift, Sparkles, ShoppingBag, Share2, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';

interface GiftIdea {
  name: string;
  reason: string;
  priceRange: string;
}

export default function Home() {
  const [recipient, setRecipient] = useState('');
  const [occasion, setOccasion] = useState('');
  const [interests, setInterests] = useState('');
  const [budget, setBudget] = useState('');
  const [loading, setLoading] = useState(false);
  const [gifts, setGifts] = useState<GiftIdea[]>([]);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setGifts([]);

    try {
      const response = await fetch('/api/gifts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          recipient,
          occasion,
          interests,
          budget,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to generate recommendations');
      }

      setGifts(data.gifts);

      setTimeout(() => {
        document.getElementById('results')?.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }, 100);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const handleCopyShare = () => {
    const shareText = `I found the perfect gift for my ${recipient.toLowerCase()} using Giftora AI! 🎁\n\nTop picks:\n${gifts.map((g, i) => `${i + 1}. ${g.name}`).join('\n')}\n\nFind your perfect gift at giftora.ai`;
    navigator.clipboard.writeText(shareText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleTryAgain = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setGifts([]);
    setInterests('');
  };

  const isFormValid = recipient && occasion && interests.trim() && budget;

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-pink-100">
      <div className="container mx-auto px-4 py-8 md:py-16 max-w-4xl">
        {/* Hero Section */}
        <div className="text-center mb-12 md:mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-pink-400 to-purple-500 rounded-full mb-6 shadow-lg">
            <Gift className="w-8 h-8 text-white" />
          </div>

          <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent mb-4">
            Find the Perfect Gift in Seconds ✨
          </h1>

          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
            Tell us about the person — AI does the rest.
          </p>
        </div>

        {/* Form Section */}
        <Card className="shadow-2xl border-0 bg-white/80 backdrop-blur-sm mb-8">
          <CardContent className="p-6 md:p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700 block">
                  Who is the gift for?
                </label>
                <Select value={recipient} onValueChange={setRecipient}>
                  <SelectTrigger className="w-full h-12 text-base border-2 border-gray-200 focus:border-purple-400 rounded-xl">
                    <SelectValue placeholder="Select relationship..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Partner">Partner</SelectItem>
                    <SelectItem value="Friend">Friend</SelectItem>
                    <SelectItem value="Parent">Parent</SelectItem>
                    <SelectItem value="Sibling">Sibling</SelectItem>
                    <SelectItem value="Child">Child</SelectItem>
                    <SelectItem value="Colleague">Colleague</SelectItem>
                    <SelectItem value="Boss">Boss</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700 block">
                  Occasion
                </label>
                <Select value={occasion} onValueChange={setOccasion}>
                  <SelectTrigger className="w-full h-12 text-base border-2 border-gray-200 focus:border-purple-400 rounded-xl">
                    <SelectValue placeholder="Select occasion..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Birthday">Birthday</SelectItem>
                    <SelectItem value="Christmas">Christmas</SelectItem>
                    <SelectItem value="Valentine's Day">Valentine's Day</SelectItem>
                    <SelectItem value="Anniversary">Anniversary</SelectItem>
                    <SelectItem value="Graduation">Graduation</SelectItem>
                    <SelectItem value="Just Because">Just Because</SelectItem>
                    <SelectItem value="Thank You">Thank You</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700 block">
                  Their interests & personality
                </label>
                <Textarea
                  value={interests}
                  onChange={(e) => setInterests(e.target.value)}
                  placeholder="e.g. loves hiking, obsessed with coffee, always reading sci-fi..."
                  className="min-h-[120px] text-base border-2 border-gray-200 focus:border-purple-400 rounded-xl resize-none"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700 block">
                  Your budget
                </label>
                <Select value={budget} onValueChange={setBudget}>
                  <SelectTrigger className="w-full h-12 text-base border-2 border-gray-200 focus:border-purple-400 rounded-xl">
                    <SelectValue placeholder="Select budget range..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Under $25">Under $25</SelectItem>
                    <SelectItem value="$25-$50">$25–$50</SelectItem>
                    <SelectItem value="$50-$100">$50–$100</SelectItem>
                    <SelectItem value="$100-$200">$100–$200</SelectItem>
                    <SelectItem value="$200+">$200+</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button
                type="submit"
                disabled={!isFormValid || loading}
                className="w-full h-14 text-lg font-semibold bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    AI is thinking of the perfect gift... 🎁
                  </span>
                ) : (
                  <span className="flex items-center justify-center gap-2">
                    <Sparkles className="w-5 h-5" />
                    Find Perfect Gifts ✨
                  </span>
                )}
              </Button>

              {error && (
                <div className="p-4 bg-red-50 border-2 border-red-200 rounded-xl text-red-600 text-sm">
                  {error}
                </div>
              )}
            </form>
          </CardContent>
        </Card>

        {/* Results Section */}
        {gifts.length > 0 && (
          <div id="results" className="space-y-8">
            <div className="text-center">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
                Perfect Gifts for Your {recipient}! 🎁
              </h2>
              <p className="text-gray-600">Hand-picked by AI just for them</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {gifts.map((gift, index) => (
                <Card
                  key={index}
                  className="group hover:shadow-2xl transition-all duration-300 border-0 bg-white overflow-hidden hover:-translate-y-1"
                >
                  <CardContent className="p-6 space-y-4">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-lg font-bold text-gray-800 leading-tight flex-1">
                        {gift.name}
                      </h3>
                      <div className="w-10 h-10 bg-gradient-to-br from-pink-100 to-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <Gift className="w-5 h-5 text-purple-600" />
                      </div>
                    </div>

                    <p className="text-sm text-gray-600 leading-relaxed">
                      {gift.reason}
                    </p>

                    <div className="pt-2 border-t border-gray-100">
                      <p className="text-sm font-semibold text-purple-600 mb-3">
                        {gift.priceRange}
                      </p>
                      <Button
                        asChild
                        className="w-full bg-gradient-to-r from-orange-400 to-orange-500 hover:from-orange-500 hover:to-orange-600 text-white rounded-lg shadow-md hover:shadow-lg transition-all duration-200"
                      >
                        <a
                          href={`https://amazon.com/s?k=${encodeURIComponent(gift.name)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-center gap-2"
                        >
                          <ShoppingBag className="w-4 h-4" />
                          Find on Amazon 🛒
                        </a>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Shareable Card */}
            <Card className="bg-gradient-to-br from-pink-500 to-purple-600 border-0 shadow-2xl text-white">
              <CardContent className="p-6 md:p-8 text-center space-y-4">
                <h3 className="text-2xl font-bold">
                  I found the perfect gift for my {recipient.toLowerCase()} using Giftora AI! 🎁
                </h3>

                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-left">
                  <p className="font-semibold mb-2">Top picks:</p>
                  <ul className="space-y-1 text-sm">
                    {gifts.map((gift, index) => (
                      <li key={index}>
                        {index + 1}. {gift.name}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <Button
                    onClick={handleCopyShare}
                    className="flex-1 bg-white text-purple-600 hover:bg-gray-100 rounded-lg h-12 font-semibold shadow-lg hover:shadow-xl transition-all duration-200"
                  >
                    <Share2 className="w-4 h-4 mr-2" />
                    {copied ? 'Copied! ✓' : 'Copy & Share 📤'}
                  </Button>

                  <Button
                    onClick={handleTryAgain}
                    className="flex-1 bg-white/10 border-2 border-white text-white hover:bg-white/20 rounded-lg h-12 font-semibold transition-all duration-200"
                  >
                    <RefreshCw className="w-4 h-4 mr-2" />
                    Try Again
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        <div className="text-center mt-16 text-gray-500 text-sm">
          <p>Powered by AI • Built with love for gift-givers everywhere</p>
        </div>
      </div>
    </div>
  );
}