import { createHmac, timingSafeEqual } from "crypto";
import type { NextRequest, NextResponse } from "next/server";

export const ADMIN_COOKIE_NAME = "portfolio_admin_session";
const SESSION_PAYLOAD = "portfolio-admin-v1";

function getAdminPasscode(): string {
  return (
    process.env.ADMIN_PASSCODE?.trim() ||
    process.env.NEXT_PUBLIC_ADMIN_PASSCODE?.trim() ||
    "kazekage01"
  );
}

function signToken(secret: string): string {
  return createHmac("sha256", secret).update(SESSION_PAYLOAD).digest("hex");
}

function safeEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a, "utf8");
  const bufB = Buffer.from(b, "utf8");
  if (bufA.length !== bufB.length) return false;
  return timingSafeEqual(bufA, bufB);
}

export function verifyPasscode(input: string): boolean {
  return safeEqual(input.trim(), getAdminPasscode());
}

export function isAdminRequest(request: NextRequest): boolean {
  const token = request.cookies.get(ADMIN_COOKIE_NAME)?.value;
  if (!token) return false;
  const expected = signToken(getAdminPasscode());
  return safeEqual(token, expected);
}

export function attachAdminSessionCookie(response: NextResponse): void {
  const token = signToken(getAdminPasscode());
  response.cookies.set(ADMIN_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7, // 7 hari
  });
}

export function clearAdminSessionCookie(response: NextResponse): void {
  response.cookies.set(ADMIN_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
}
