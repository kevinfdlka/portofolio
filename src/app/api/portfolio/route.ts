import { NextResponse, type NextRequest } from "next/server";
import { isAdminRequest } from "@/lib/adminAuth";
import {
  deleteCloudPortfolio,
  isBlobConfigured,
  mergeWithDefaults,
  readCloudPortfolio,
  writeCloudPortfolio,
} from "@/lib/blobStore";
import type { PortfolioData } from "@/data/portfolio";

export async function GET() {
  const result = await readCloudPortfolio();
  return NextResponse.json(result, {
    headers: { "Cache-Control": "no-store, max-age=0" },
  });
}

export async function POST(request: NextRequest) {
  if (!isAdminRequest(request)) {
    return NextResponse.json(
      { ok: false, error: "Sesi admin tidak valid. Silakan login ulang." },
      { status: 401 }
    );
  }

  try {
    const payload = (await request.json()) as Partial<PortfolioData>;
    if (!payload.profile || !Array.isArray(payload.projects)) {
      return NextResponse.json(
        { ok: false, error: "Format data portofolio tidak valid." },
        { status: 400 }
      );
    }

    const normalized = mergeWithDefaults(payload);

    if (!isBlobConfigured()) {
      return NextResponse.json({
        ok: true,
        storage: "local-fallback",
        blobConfigured: false,
        data: normalized,
      });
    }

    const url = await writeCloudPortfolio(normalized);
    return NextResponse.json({
      ok: true,
      storage: "vercel-blob",
      blobConfigured: true,
      url,
      data: normalized,
    });
  } catch (err) {
    console.error("Failed to save portfolio to Vercel Blob:", err);
    return NextResponse.json(
      { ok: false, error: "Gagal menyimpan data ke Vercel Blob." },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  if (!isAdminRequest(request)) {
    return NextResponse.json(
      { ok: false, error: "Sesi admin tidak valid." },
      { status: 401 }
    );
  }

  try {
    await deleteCloudPortfolio();
    return NextResponse.json({
      ok: true,
      blobConfigured: isBlobConfigured(),
    });
  } catch (err) {
    console.error("Failed to reset Vercel Blob portfolio:", err);
    return NextResponse.json(
      { ok: false, error: "Gagal mereset data cloud." },
      { status: 500 }
    );
  }
}
