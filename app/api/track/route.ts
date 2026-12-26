import { randomUUID } from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { VISITOR_COOKIE } from "@/lib/visitor";

/**
 * Our own visitor statistics. The browser reports page views and clicks here; this route adds
 * the IP, country and device, and passes them to ScaleUp Admin with the shared secret.
 * Nothing is sent to an outside analytics company.
 */
const id = z.string().regex(/^[\w-]{8,64}$/);
const body = z.discriminatedUnion("t", [
  z.object({ t: z.literal("view"), view: id, session: id, path: z.string().max(300), ref: z.string().max(500).default(""), query: z.string().max(500).default("") }),
  z.object({ t: z.literal("end"), view: id, seconds: z.number().int().min(0).max(7200), scroll: z.number().int().min(0).max(100) }),
  z.object({ t: z.literal("event"), session: id, path: z.string().max(300), type: z.string().regex(/^[a-z-]{2,30}$/), label: z.string().max(120).default("") })
]);

const BOT = /bot|crawl|spider|slurp|preview|facebookexternalhit|headless|lighthouse|pingdom|uptime|curl|wget|python|axios|node-fetch/i;

// Max 120 reports per IP per minute (in memory, resets on restart).
const hits = new Map<string, { n: number; until: number }>();
function limited(ip: string) {
  const now = Date.now();
  if (hits.size > 5000) for (const [k, v] of hits) if (now > v.until) hits.delete(k);
  const h = hits.get(ip);
  if (!h || now > h.until) {
    hits.set(ip, { n: 1, until: now + 60_000 });
    return false;
  }
  return ++h.n > 120;
}

const done = () => new NextResponse(null, { status: 204 });

export async function POST(request: NextRequest) {
  const url = process.env.ADMIN_INBOUND_URL;
  const secret = process.env.INBOUND_SECRET;
  const h = request.headers;
  const ua = h.get("user-agent") ?? "";
  const site = h.get("sec-fetch-site");
  if (!url || !secret || !ua || BOT.test(ua) || (site && site !== "same-origin")) return done();

  const ip = h.get("cf-connecting-ip") ?? h.get("x-forwarded-for")?.split(",")[0].trim() ?? "local";
  if (limited(ip)) return done();
  const parsed = body.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return done();

  const known = request.cookies.get(VISITOR_COOKIE)?.value;
  // Only a page view may start a new visitor.
  if (!known && parsed.data.t !== "view") return done();
  const visitor = known && id.safeParse(known).success ? known : randomUUID();

  try {
    await fetch(new URL("visit", url), {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-inbound-secret": secret },
      body: JSON.stringify({ ...parsed.data, visitor, ip, country: h.get("cf-ipcountry") ?? "", city: h.get("cf-ipcity") ?? "", ua: ua.slice(0, 400) }),
      cache: "no-store",
      signal: AbortSignal.timeout(4000)
    });
  } catch {
    // Statistics must never get in a visitor's way.
  }

  const res = done();
  if (visitor !== known) {
    res.cookies.set(VISITOR_COOKIE, visitor, { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", maxAge: 60 * 60 * 24 * 365, path: "/" });
  }
  return res;
}
