import { context, localAnswer } from "@/lib/answer";
import { limited } from "@/lib/limit";

export async function POST(req: Request) {
  if (limited(req, "chat", 15)) return Response.json({ error: "Too many messages. Please wait a minute." }, { status: 429 });
  const body = await req.json().catch(() => null);
  const message = typeof body?.message === "string" ? body.message.trim() : "";
  if (!message || message.length > 500) return Response.json({ error: "Please send 1 to 500 characters." }, { status: 400 });

  const key = process.env.ANTHROPIC_API_KEY;
  if (key) {
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "content-type": "application/json", "x-api-key": key, "anthropic-version": "2023-06-01" },
        body: JSON.stringify({
          model: process.env.CHAT_MODEL || "claude-haiku-5-5",
          max_tokens: 400,
          system: `You are the assistant on a portfolio website. Answer briefly in plain text, only from these facts. Never invent experience, education, statistics or prices. If unknown, point to /contact.\n${context()}`,
          messages: [{ role: "user", content: message }],
        }),
        signal: AbortSignal.timeout(20_000),
      });
      if (res.ok) {
        const data = (await res.json()) as { content: { type: string; text?: string }[] };
        const reply = data.content.map((c) => c.text ?? "").join("").trim();
        if (reply) return Response.json({ reply });
      } else console.error("Chat API error", res.status);
    } catch (e) {
      console.error("Chat API failed", e);
    }
  }
  return Response.json({ reply: localAnswer(message) });
}
