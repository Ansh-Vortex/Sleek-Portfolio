import { cookies } from "next/headers";
import { Redis } from "@upstash/redis";

const KEY = "portfolio:views";
const COOKIE = "pv";
const DAY = 60 * 60 * 24;

function redis() {
  const url = process.env.UPSTASH_REDIS_REST_URL ?? process.env.KV_REST_API_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN ?? process.env.KV_REST_API_TOKEN;
  return url && token ? new Redis({ url, token }) : null;
}

export async function POST() {
  const db = redis();
  if (!db) return Response.json({ views: null });

  try {
    const store = await cookies();
    let views: number;
    if (store.get(COOKIE)) {
      views = Number(await db.get<number>(KEY)) || 0;
    } else {
      views = await db.incr(KEY);
      store.set(COOKIE, "1", {
        maxAge: DAY,
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        path: "/",
      });
    }
    return Response.json({ views });
  } catch {
    return Response.json({ views: null }, { status: 503 });
  }
}
