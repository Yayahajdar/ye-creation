import { getStore } from "@netlify/blobs";
import type { Config, Context } from "@netlify/functions";

const ALLOWED_ORIGINS = new Set([
  "https://yayahajdar.github.io",
  "https://ye-creation.netlify.app",
  "http://localhost:8888",
  "http://localhost:8000",
  "http://localhost:3000",
  "http://127.0.0.1:8000",
  "http://127.0.0.1:8888",
]);

function corsHeaders(req: Request): Record<string, string> {
  const origin = req.headers.get("origin") || "";
  const allowOrigin = ALLOWED_ORIGINS.has(origin)
    ? origin
    : "https://yayahajdar.github.io";

  return {
    "Access-Control-Allow-Origin": allowOrigin,
    "Access-Control-Allow-Methods": "GET, POST, DELETE, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
    "Vary": "Origin",
  };
}

function jsonResponse(
  req: Request,
  body: unknown,
  status = 200
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      ...corsHeaders(req),
    },
  });
}

function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

function isAuthorized(req: Request): boolean {
  const expected = Netlify.env.get("DEVIS_SYNC_SECRET") || "";
  if (!expected) return false;
  const authHeader = req.headers.get("authorization") || "";
  if (!authHeader.startsWith("Bearer ")) return false;
  const token = authHeader.slice(7).trim();
  return timingSafeEqual(token, expected);
}

function cleanStr(val: unknown, maxLen: number): string {
  if (typeof val !== "string") return "";
  return val.trim().slice(0, maxLen);
}

export default async (req: Request, context: Context): Promise<Response> => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: corsHeaders(req) });
  }

  const store = getStore("devis-inbox");

  // 1) Public endpoint: receive a new devis submission from the website
  if (req.method === "POST") {
    let payload: Record<string, unknown>;
    try {
      payload = (await req.json()) as Record<string, unknown>;
    } catch {
      return jsonResponse(req, { ok: false, error: "Invalid JSON body" }, 400);
    }

    // Silent honeypot check against spam bots
    const honeypot = cleanStr(payload.website, 120);
    if (honeypot) {
      return jsonResponse(req, { ok: true, id: "YE-OK" }, 200);
    }

    const name = cleanStr(payload.name, 140);
    const email = cleanStr(payload.email, 180);
    const profile = cleanStr(payload.profile, 120);
    const service = cleanStr(payload.service, 160);
    const timeline = cleanStr(payload.timeline, 120);
    const message = cleanStr(payload.message, 4000);
    const lang = cleanStr(payload.lang, 10) || "fr";
    const rgpdConsent = payload.rgpdConsent === true;

    if (!rgpdConsent) {
      return jsonResponse(req, { ok: false, error: "RGPD consent required" }, 400);
    }
    if (!name || !email || !email.includes("@") || message.length < 3) {
      return jsonResponse(req, { ok: false, error: "Missing required fields" }, 400);
    }

    const now = new Date();
    const ymd = now.toISOString().slice(0, 10).replace(/-/g, "");
    const shortRand = crypto.randomUUID().replace(/-/g, "").slice(0, 6).toUpperCase();
    const id = `YE-${ymd}-${shortRand}`;
    const key = `pending/${now.getTime()}-${id}.json`;

    const record = {
      id,
      createdAt: now.toISOString(),
      status: "pending",
      lang,
      name,
      email,
      profile: profile || "—",
      service: service || "—",
      timeline: timeline || "—",
      message,
      country: context.geo?.country?.code || null,
      source: req.headers.get("origin") || "web",
    };

    await store.setJSON(key, record);

    return jsonResponse(
      req,
      { ok: true, id, receivedAt: record.createdAt },
      201
    );
  }

  // 2) Authenticated endpoint: list pending devis submissions for local Paperclip sync
  if (req.method === "GET") {
    if (!isAuthorized(req)) {
      return jsonResponse(req, { ok: false, error: "Unauthorized" }, 401);
    }

    const { blobs } = await store.list({ prefix: "pending/" });
    const items: Array<{ key: string; data: unknown }> = [];

    for (const blob of blobs) {
      const data = await store.get(blob.key, { type: "json" });
      if (data) {
        items.push({ key: blob.key, data });
      }
    }

    return jsonResponse(req, { ok: true, count: items.length, items }, 200);
  }

  // 3) Authenticated endpoint: mark a synced devis as processed (delete from pending queue)
  if (req.method === "DELETE") {
    if (!isAuthorized(req)) {
      return jsonResponse(req, { ok: false, error: "Unauthorized" }, 401);
    }

    const url = new URL(req.url);
    const key = url.searchParams.get("key") || "";
    if (!key.startsWith("pending/") || key.includes("..")) {
      return jsonResponse(req, { ok: false, error: "Invalid key" }, 400);
    }

    await store.delete(key);
    return jsonResponse(req, { ok: true, deleted: key }, 200);
  }

  return jsonResponse(req, { ok: false, error: "Method not allowed" }, 405);
};

export const config: Config = {
  path: "/api/devis",
};
