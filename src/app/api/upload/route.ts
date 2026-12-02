import { NextResponse, type NextRequest } from "next/server";
import { isAdminRequest } from "@/lib/adminAuth";
import { isBlobConfigured, uploadImageToBlob } from "@/lib/blobStore";

const ALLOWED_MIME = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
  "image/svg+xml",
]);

const MAX_BYTES = 4.2 * 1024 * 1024; // aman di bawah batas 4.5MB Serverless Vercel

export async function POST(request: NextRequest) {
  if (!isAdminRequest(request)) {
    return NextResponse.json(
      { ok: false, error: "Sesi admin tidak valid. Silakan login ulang." },
      { status: 401 }
    );
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");
    const rawFolder = formData.get("folder");
    const folder = rawFolder === "profile" ? "profile" : "projects";

    if (!(file instanceof File)) {
      return NextResponse.json(
        { ok: false, error: "File gambar tidak ditemukan." },
        { status: 400 }
      );
    }

    if (!ALLOWED_MIME.has(file.type)) {
      return NextResponse.json(
        {
          ok: false,
          error: "Format harus gambar (PNG, JPG, WebP, GIF, atau SVG).",
        },
        { status: 400 }
      );
    }

    if (file.size > MAX_BYTES) {
      return NextResponse.json(
        { ok: false, error: "Ukuran gambar maksimal 4 MB." },
        { status: 413 }
      );
    }

    if (!isBlobConfigured()) {
      return NextResponse.json({
        ok: true,
        storage: "local-fallback",
        blobConfigured: false,
        url: null,
      });
    }

    const url = await uploadImageToBlob(file, folder);
    return NextResponse.json({
      ok: true,
      storage: "vercel-blob",
      blobConfigured: true,
      url,
      sizeKb: Math.max(1, Math.round(file.size / 1024)),
    });
  } catch (err) {
    console.error("Upload to Vercel Blob failed:", err);
    return NextResponse.json(
      { ok: false, error: "Gagal mengunggah gambar ke Vercel Blob." },
      { status: 500 }
    );
  }
}
