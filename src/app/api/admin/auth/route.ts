import { NextResponse, type NextRequest } from "next/server";
import {
  attachAdminSessionCookie,
  clearAdminSessionCookie,
  isAdminRequest,
  verifyPasscode,
} from "@/lib/adminAuth";
import { isBlobConfigured } from "@/lib/blobStore";

export async function GET(request: NextRequest) {
  return NextResponse.json(
    {
      authenticated: isAdminRequest(request),
      blobConfigured: isBlobConfigured(),
    },
    { headers: { "Cache-Control": "no-store, max-age=0" } }
  );
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as { passcode?: string };
    const passcode = typeof body.passcode === "string" ? body.passcode : "";

    if (!verifyPasscode(passcode)) {
      return NextResponse.json(
        { ok: false, error: "Passcode tidak valid. Silakan coba lagi." },
        { status: 401 }
      );
    }

    const response = NextResponse.json({
      ok: true,
      authenticated: true,
      blobConfigured: isBlobConfigured(),
    });
    attachAdminSessionCookie(response);
    return response;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Permintaan login tidak valid." },
      { status: 400 }
    );
  }
}

export async function DELETE() {
  const response = NextResponse.json({ ok: true, authenticated: false });
  clearAdminSessionCookie(response);
  return response;
}
