import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";

export async function POST(req: Request) {
  try {
    console.log("✅ NEW GEMINI SDK ROUTE HIT");

    const { messages, isFinal } = await req.json();

    if (!messages) {
      throw new Error("Messages missing");
    }

    const apiKey = process.env.GOOGLE_API_KEY;
    if (!apiKey) {
      throw new Error("GOOGLE_API_KEY missing");
    }

    const ai = new GoogleGenAI({ apiKey });

    const conversation = messages
      .map((m: any) => `${m.role}: ${m.content}`)
      .join("\n");

    const prompt = isFinal
      ? `Generate a full travel plan in JSON format based on:\n${conversation}`
      : `Collect travel info step-by-step. Return JSON with:
      { "responseText": "...", "ui": "budget | groupSize | tripDuration | final | null" }
      Conversation:
      ${conversation}`;

    const response = await ai.models.generateContent({
      model: "gemini-1.5-flash",
      contents: prompt,
    });

    const text = response.text;

    return NextResponse.json({
      responseText: text,
      ui: null,
    });

  } catch (error: any) {
    console.error("SERVER ERROR:", error);
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}
