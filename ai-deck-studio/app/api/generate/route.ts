import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';
import { getMockDeck } from '@/features/ai-service/mockData';
import { buildSystemPrompt, buildUserPrompt } from '@/features/ai-service/prompt';
import { GEMINI_API_KEY, GEMINI_MODEL, GEMINI_MAX_TOKENS, GEMINI_TEMPERATURE, MOCK_AI } from '@/lib/config';
import { UserInputSchema } from '@/lib/zodSchemas';
import { DeckOutput } from '@/types/deck';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const input = UserInputSchema.parse(body);

    if (MOCK_AI) {
      // Simulate network delay
      await new Promise((resolve) => setTimeout(resolve, 1500));
      return NextResponse.json(getMockDeck(input.toolName));
    }

    if (!GEMINI_API_KEY) {
      throw new Error("GEMINI_API_KEY is not set.");
    }

    const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY });

    const systemInstruction = buildSystemPrompt();
    const userPrompt = buildUserPrompt(input);

    const response = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: userPrompt,
      config: {
        systemInstruction: systemInstruction,
        temperature: GEMINI_TEMPERATURE,
        maxOutputTokens: GEMINI_MAX_TOKENS,
        responseMimeType: "application/json",
      }
    });

    const content = response.text;
    if (!content) {
      throw new Error("No content received from Gemini");
    }

    const rawDeck = JSON.parse(content);
    
    // Validate the structure (without IDs first, then add them)
    // The prompt should generate a 'slides' array.
    if (!rawDeck.slides || !Array.isArray(rawDeck.slides)) {
        throw new Error("Invalid format received from AI.");
    }

    const deck: DeckOutput = {
        title: rawDeck.title || `${input.toolName} Carousel`,
        caption: rawDeck.caption || '',
        hashtags: rawDeck.hashtags || [],
        slides: rawDeck.slides.map((slide: any) => ({
            ...slide,
            id: crypto.randomUUID()
        }))
    };

    return NextResponse.json(deck);

  } catch (error: any) {
    console.error("Generate API Error:", error);
    return NextResponse.json(
      { message: error.message || "Failed to generate deck" },
      { status: 500 }
    );
  }
}
