import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { recipient, occasion, interests, budget } = await request.json();

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: 'API key not configured' },
        { status: 500 }
      );
    }

    const prompt = `You are a professional gift recommendation expert. Based on the following information, suggest exactly 5 perfect gift ideas:

Recipient: ${recipient}
Occasion: ${occasion}
Interests & Personality: ${interests}
Budget: ${budget}

For each gift, provide:
1. A specific, creative gift name
2. A compelling one-sentence reason why this gift is perfect for THIS specific person based on their interests
3. An estimated price range that fits within the budget

Return your response as a valid JSON array with exactly 5 objects. Each object must have these fields:
- name: string (the gift name)
- reason: string (why it's perfect for them)
- priceRange: string (e.g., "$30-40" or "$15-25")

Example format:
[
  {
    "name": "Premium Hiking Boots",
    "reason": "Perfect for someone who loves outdoor adventures and hiking trails",
    "priceRange": "$80-120"
  }
]

Return ONLY the JSON array, no other text.`;

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-exp:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: prompt,
                },
              ],
            },
          ],
          generationConfig: {
            temperature: 0.9,
            topK: 40,
            topP: 0.95,
            maxOutputTokens: 2048,
          },
        }),
      }
    );

    if (!response.ok) {
      const errorData = await response.text();
      console.error('Gemini API error:', errorData);
      return NextResponse.json(
        { error: 'Failed to generate gift recommendations' },
        { status: response.status }
      );
    }

    const data = await response.json();
    const generatedText = data.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!generatedText) {
      return NextResponse.json(
        { error: 'No response from AI' },
        { status: 500 }
      );
    }

    let gifts;
    try {
      const jsonMatch = generatedText.match(/\[[\s\S]*\]/);
      if (jsonMatch) {
        gifts = JSON.parse(jsonMatch[0]);
      } else {
        gifts = JSON.parse(generatedText);
      }
    } catch (parseError) {
      console.error('Parse error:', parseError);
      console.error('Generated text:', generatedText);
      return NextResponse.json(
        { error: 'Failed to parse AI response' },
        { status: 500 }
      );
    }

    if (!Array.isArray(gifts) || gifts.length === 0) {
      return NextResponse.json(
        { error: 'Invalid response format' },
        { status: 500 }
      );
    }

    return NextResponse.json({ gifts });
  } catch (error) {
    console.error('Error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
