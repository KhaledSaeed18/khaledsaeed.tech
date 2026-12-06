/**
 * Refresh on demand. Articles from DEV are re-read hourly on their own
 * (lib/data/devto); this is for the moment right after an edit, when an hour
 * is too long. DEV no longer sends webhooks, so the call is made by hand:
 *
 *   curl -X POST https://khaledsaeed.tech/api/revalidate \
 *     -H "Authorization: Bearer $REVALIDATE_SECRET"
 *
 * It drops everything cached from DEV. Each page that shows an article is
 * then rebuilt from DEV's current data on its next visit, and that visitor
 * waits for the fresh page instead of being handed the old one.
 */

import { createHash, timingSafeEqual } from "node:crypto"
import { revalidateTag } from "next/cache"

import { DEVTO_TAG } from "@/lib/data/devto"

const digest = (s: string) => createHash("sha256").update(s).digest()

function reply(status: number, body: Record<string, unknown>) {
  return Response.json(body, {
    status,
    headers: {
      "cache-control": "no-store",
      "x-robots-tag": "noindex, nofollow",
    },
  })
}

export function POST(request: Request) {
  const secret = process.env.REVALIDATE_SECRET
  // Without a secret set there is nothing to check a caller against.
  if (!secret)
    return reply(503, { revalidated: false, error: "not configured" })

  const given = request.headers.get("authorization") ?? ""
  const token = given.startsWith("Bearer ") ? given.slice(7) : ""
  // Compared as digests: equal lengths, and no timing hint about the secret.
  if (!token || !timingSafeEqual(digest(token), digest(secret)))
    return reply(401, { revalidated: false, error: "unauthorized" })

  // expire 0: the old copy is never served again, the next visit refetches.
  revalidateTag(DEVTO_TAG, { expire: 0 })
  return reply(200, {
    revalidated: true,
    tag: DEVTO_TAG,
    at: new Date().toISOString(),
  })
}
