import { z } from "zod";
import { buildSystemPrompt } from "@/lib/ai-knowledge";

/**
 * Website assistant. Talks to any OpenAI-compatible chat API, so the AI
 * provider is just settings in .env (see .env.example):
 *   primary  — Google Gemini free tier by default
 *   fallback — optional second provider (e.g. Groq) used when the first fails
 * The API keys stay on the server; the browser only ever calls /api/chat.
 */

type Provider = { name: string; baseUrl: string; apiKey: string; model: string };

function providers(): Provider[] {
  const list: Provider[] = [];
  const env = process.env;
  if (env.AI_API_KEY && !env.AI_API_KEY.startsWith("sk-...")) {
    list.push({
      name: "primary",
      baseUrl: env.AI_BASE_URL || "https://generativelanguage.googleapis.com/v1beta/openai",
      apiKey: env.AI_API_KEY,
      model: env.AI_MODEL || "gemini-3.5-flash-lite"
    });
  }
  if (env.AI_FALLBACK_API_KEY) {
    list.push({
      name: "fallback",
      baseUrl: env.AI_FALLBACK_BASE_URL || "https://api.groq.com/openai/v1",
      apiKey: env.AI_FALLBACK_API_KEY,
      model: env.AI_FALLBACK_MODEL || "openai/gpt-oss-20b"
    });
  }
  return list;
}

const bodySchema = z.object({
  messages: z
    .array(z.object({ role: z.enum(["user", "assistant"]), content: z.string().trim().min(1).max(1200) }))
    .min(1)
    .max(40)
});

// Per visitor: 20 messages per 10 minutes. Whole site: a daily cap that keeps us inside free-tier quotas.
// In-memory, so both reset when the server restarts — fine for one small container.
const perIp = new Map<string, { n: number; until: number }>();
const daily = { day: "", n: 0 };
const DAILY_LIMIT = Number(process.env.AI_DAILY_LIMIT || 800);

function overLimit(ip: string) {
  const now = Date.now();
  const today = new Date().toISOString().slice(0, 10);
  if (daily.day !== today) {
    daily.day = today;
    daily.n = 0;
    perIp.clear();
  }
  if (daily.n >= DAILY_LIMIT) return "daily";
  const h = perIp.get(ip);
  if (!h || now > h.until) perIp.set(ip, { n: 1, until: now + 10 * 60 * 1000 });
  else if (++h.n > 20) return "visitor";
  daily.n++;
  return null;
}

let systemPrompt: string | null = null;

async function ask(p: Provider, messages: { role: string; content: string }[]) {
  const res = await fetch(`${p.baseUrl.replace(/\/$/, "")}/chat/completions`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${p.apiKey}` },
    body: JSON.stringify({ model: p.model, messages, temperature: 0.4, max_tokens: 600 }),
    signal: AbortSignal.timeout(25_000)
  });
  if (!res.ok) throw new Error(`${p.name} ${res.status}`);
  const data = (await res.json()) as { choices?: { message?: { content?: string } }[] };
  const text = data.choices?.[0]?.message?.content?.trim();
  if (!text) throw new Error(`${p.name} empty`);
  return text;
}

export async function POST(request: Request) {
  let parsed;
  try {
    parsed = bodySchema.safeParse(await request.json());
  } catch {
    return Response.json({ error: "bad_request" }, { status: 400 });
  }
  if (!parsed.success) return Response.json({ error: "bad_request" }, { status: 400 });

  const list = providers();
  if (!list.length) return Response.json({ error: "offline" }, { status: 503 });

  const ip =
    request.headers.get("cf-connecting-ip") ||
    request.headers.get("x-forwarded-for")?.split(",")[0].trim() ||
    "unknown";
  const limit = overLimit(ip);
  if (limit) return Response.json({ error: limit === "daily" ? "busy" : "slow_down" }, { status: 429 });

  systemPrompt ??= buildSystemPrompt();
  // Only the last 12 turns go to the model: enough context, small and cheap.
  const messages = [{ role: "system", content: systemPrompt }, ...parsed.data.messages.slice(-12)];

  for (const p of list) {
    try {
      const reply = await ask(p, messages);
      return Response.json({ reply });
    } catch (err) {
      console.error("[chat]", err instanceof Error ? err.message : err);
    }
  }
  return Response.json({ error: "offline" }, { status: 503 });
}
