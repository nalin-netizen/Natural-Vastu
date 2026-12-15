import { describe, expect, it } from "vitest";
import { hashPassword, verifyPassword } from "@/lib/security/password";
import {
  checkRateLimit,
  generateReferenceCode,
  isDuplicateSubmission,
} from "@/lib/security/rate-limit";

describe("Security Helpers", () => {
  it("hashes and verifies passwords with timing-safe scrypt", () => {
    const hash = hashPassword("StrongPass!2026");
    expect(hash).toContain(":");
    expect(verifyPassword("StrongPass!2026", hash)).toBe(true);
    expect(verifyPassword("WrongPass!2026", hash)).toBe(false);
  });

  it("generates unique enquiry reference codes", () => {
    const a = generateReferenceCode("NV");
    const b = generateReferenceCode("NV");
    expect(a).toMatch(/^NV-\d{8}-[A-F0-9]{4}$/);
    expect(a).not.toBe(b);
  });

  it("enforces rate limiting and duplicate submission prevention", () => {
    const key = `test-rate-${Date.now()}`;
    expect(checkRateLimit(key, 2, 10_000).allowed).toBe(true);
    expect(checkRateLimit(key, 2, 10_000).allowed).toBe(true);
    expect(checkRateLimit(key, 2, 10_000).allowed).toBe(false);

    const fp = `dup-${Date.now()}`;
    expect(isDuplicateSubmission(fp, 10_000)).toBe(false);
    expect(isDuplicateSubmission(fp, 10_000)).toBe(true);
  });
});
