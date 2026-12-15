import crypto from "node:crypto";

interface RateBucket {
  count: number;
  resetAt: number;
}

const buckets = new Map<string, RateBucket>();

export function hashIp(ip: string): string {
  return crypto.createHash("sha256").update(ip).digest("hex").slice(0, 16);
}

export function checkRateLimit(
  key: string,
  limit = 10,
  windowMs = 60_000
): { allowed: boolean; remaining: number; retryAfterSeconds: number } {
  const now = Date.now();
  const existing = buckets.get(key);

  if (!existing || existing.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, remaining: limit - 1, retryAfterSeconds: 0 };
  }

  if (existing.count >= limit) {
    return {
      allowed: false,
      remaining: 0,
      retryAfterSeconds: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
    };
  }

  existing.count += 1;
  return {
    allowed: true,
    remaining: Math.max(0, limit - existing.count),
    retryAfterSeconds: 0,
  };
}

const recentSubmissionFingerprints = new Map<string, number>();

export function isDuplicateSubmission(fingerprint: string, ttlMs = 120_000): boolean {
  const now = Date.now();
  for (const [k, exp] of recentSubmissionFingerprints.entries()) {
    if (exp <= now) {
      recentSubmissionFingerprints.delete(k);
    }
  }
  const existing = recentSubmissionFingerprints.get(fingerprint);
  if (existing && existing > now) {
    return true;
  }
  recentSubmissionFingerprints.set(fingerprint, now + ttlMs);
  return false;
}

export function generateReferenceCode(prefix: "NV" | "NV-P" | "NV-C" = "NV"): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  const rand = crypto.randomBytes(2).toString("hex").toUpperCase();
  return `${prefix}-${y}${m}${d}-${rand}`;
}
