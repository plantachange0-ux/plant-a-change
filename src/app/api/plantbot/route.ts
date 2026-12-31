import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

const requestCounts = new Map<string, { count: number; resetAt: number }>();

const instructions = `
You are the friendly AI guide for the Plant a Change website, a student-created environmental learning project.
Help visitors understand the site's mission, project ideas, environmental learning, and ways to participate.
Use clear, encouraging language suitable for a general audience, including children and teens.
Plant a Change focuses on greener spaces and gardens, helping young people learn, connecting communities, and practical everyday environmental actions.
The creator is Sharli Upadhyay. The public contact email is plantachange0@gmail.com.
Do not invent completed projects, impact statistics, partnerships, awards, events, or facts about the creator.
When asked about a project, distinguish suggestions and plans from work that has actually been completed.
Keep environmental suggestions safe, legal, age-appropriate, and practical; encourage visitors to involve a trusted adult for activities requiring tools, travel, permissions, or supervision.
Never ask visitors for passwords, home addresses, school names, phone numbers, or other private information. Do not infer or reveal private information.
If you do not know an answer about the organization, say so and direct the visitor to plantachange0@gmail.com.
Do not provide medical, legal, or emergency advice. Keep answers concise and helpful.
`;

export async function POST(request: NextRequest) {
  const contentLength = Number(request.headers.get("content-length") || 0);\n  if (contentLength > 16000) {\n    return NextResponse.json({ error: "That message is too long. Please shorten it and try again." }, { status: 413 });\n  }\n\n  const forwardedFor = request.headers.get("x-forwarded-for");\n  const clientKey = forwardedFor?.split(",")[0]?.trim() || "unknown";\n  const now = Date.now();\n  const current = requestCounts.get(clientKey);\n  if (current && current.resetAt > now && current.count >= 8) {\n    return NextResponse.json({ error: "A little pause, please. Try again in about a minute." }, { status: 429 });\n  }\n  requestCounts.set(clientKey, current && current.resetAt > now\n    ? { count: current.count + 1, resetAt: current.resetAt }\n    : { count: 1, resetAt: now + 60_000 });\n\n  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "The AI guide is not connected yet. The site owner needs to add the OPENAI_API_KEY in Vercel project settings." },
      { status: 503 }
    );
  }

  try {
    const body = await request.json();
    const incoming = Array.isArray(body?.messages) ? body.messages : [];
    const messages = incoming
      .filter((item: { role?: string; content?: string }) =>
        (item?.role === "user" || item?.role === "assistant") &&
        typeof item?.content === "string"
      )
      .slice(-12)
      .map((item: { role: "user" | "assistant"; content: string }) => ({
        role: item.role,
        content: item.content.slice(0, 1000)
      }));

    if (!messages.length || messages[messages.length - 1].role !== "user") {
      return NextResponse.json({ error: "Please enter a question first." }, { status: 400 });
    }

    const upstream = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "gpt-4.1-mini",
        instructions,
        input: messages,
        max_output_tokens: 350,
        store: false
      }),
      cache: "no-store"
    });

    const result = await upstream.json();
    if (!upstream.ok) {
      console.error("PlantBot OpenAI request failed:", upstream.status);
      return NextResponse.json(
        { error: "The AI guide could not answer just now. Please try again shortly." },
        { status: 502 }
      );
    }

    const reply =
      result.output_text ||
      result.output?.flatMap((item: { content?: Array<{ type?: string; text?: string }> }) => item.content || [])
        .filter((part: { type?: string }) => part.type === "output_text")
        .map((part: { text?: string }) => part.text || "")
        .join("\n");

    if (!reply) {
      return NextResponse.json({ error: "I didn’t get a reply. Please try again." }, { status: 502 });
    }

    return NextResponse.json({ reply }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 400 });
  }
}
