import OpenAI from "openai";
import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  try {
    const supabase = createClient();
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) return NextResponse.json({ error: "Please sign in to use AI." }, { status: 401 });

    const { prompt } = await request.json();
    if (typeof prompt !== "string" || !prompt.trim()) return NextResponse.json({ error: "A prompt is required." }, { status: 400 });
    if (!process.env.OPENAI_API_KEY) return NextResponse.json({ error: "AI is not configured. Add OPENAI_API_KEY to your environment." }, { status: 503 });
    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const response = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: "You are Nexora AI, a concise and practical productivity assistant. Give clear, actionable answers." },
        { role: "user", content: prompt.slice(0, 8000) }
      ]
    });
    const result = response.choices[0]?.message?.content?.trim() ?? "";
    if (!result) return NextResponse.json({ error: "The AI returned an empty response." }, { status: 502 });

    const { error: saveError } = await supabase
      .from("ai_generations")
      .insert({ user_id: user.id, prompt: prompt.trim(), result });
    if (saveError) return NextResponse.json({ error: "AI responded, but could not save the result." }, { status: 500 });

    return NextResponse.json({ result });
  } catch (error) {
    console.error("AI request failed", error);
    return NextResponse.json({ error: "Unable to process the AI request." }, { status: 500 });
  }
}