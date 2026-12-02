import { del, list, put } from "@vercel/blob";
import { defaultPortfolioData, type PortfolioData } from "@/data/portfolio";

const STATE_PREFIX = "portfolio/state-";

export function isBlobConfigured(): boolean {
  return Boolean(
    process.env.BLOB_READ_WRITE_TOKEN || process.env.BLOB_STORE_ID
  );
}

export function mergeWithDefaults(partial: Partial<PortfolioData>): PortfolioData {
  return {
    ...defaultPortfolioData,
    ...partial,
    profile: {
      ...defaultPortfolioData.profile,
      ...(partial.profile ?? {}),
    },
    biodata: {
      ...defaultPortfolioData.biodata,
      ...(partial.biodata ?? {}),
    },
    footer: {
      ...defaultPortfolioData.footer,
      ...(partial.footer ?? {}),
    },
    skills: Array.isArray(partial.skills)
      ? partial.skills
      : defaultPortfolioData.skills,
    services: Array.isArray(partial.services)
      ? partial.services
      : defaultPortfolioData.services,
    projects: Array.isArray(partial.projects)
      ? partial.projects
      : defaultPortfolioData.projects,
    timeline: Array.isArray(partial.timeline)
      ? partial.timeline
      : defaultPortfolioData.timeline,
  };
}

export async function readCloudPortfolio(): Promise<{
  data: PortfolioData;
  source: "cloud" | "default";
  blobConfigured: boolean;
}> {
  if (!isBlobConfigured()) {
    return {
      data: defaultPortfolioData,
      source: "default",
      blobConfigured: false,
    };
  }

  try {
    const { blobs } = await list({ prefix: STATE_PREFIX });
    if (!blobs.length) {
      return {
        data: defaultPortfolioData,
        source: "default",
        blobConfigured: true,
      };
    }

    const latest = [...blobs].sort(
      (a, b) => b.uploadedAt.getTime() - a.uploadedAt.getTime()
    )[0];

    const res = await fetch(latest.url, { cache: "no-store" });
    if (!res.ok) {
      throw new Error(`Gagal membaca blob (${res.status})`);
    }

    const parsed = (await res.json()) as Partial<PortfolioData>;
    return {
      data: mergeWithDefaults(parsed),
      source: "cloud",
      blobConfigured: true,
    };
  } catch (err) {
    console.error("Error reading Vercel Blob portfolio:", err);
    return {
      data: defaultPortfolioData,
      source: "default",
      blobConfigured: true,
    };
  }
}

export async function writeCloudPortfolio(data: PortfolioData): Promise<string> {
  const existing = await list({ prefix: STATE_PREFIX });

  const uploaded = await put(
    `${STATE_PREFIX}${Date.now()}.json`,
    JSON.stringify(data),
    {
      access: "public",
      addRandomSuffix: true,
      contentType: "application/json; charset=utf-8",
      cacheControlMaxAge: 60,
    }
  );

  // Hapus file state lama agar storage tetap bersih & hemat
  const oldUrls = existing.blobs
    .map((b) => b.url)
    .filter((url) => url !== uploaded.url);
  if (oldUrls.length > 0) {
    await del(oldUrls).catch(() => {});
  }

  return uploaded.url;
}

export async function deleteCloudPortfolio(): Promise<void> {
  if (!isBlobConfigured()) return;
  const existing = await list({ prefix: STATE_PREFIX });
  if (existing.blobs.length > 0) {
    await del(existing.blobs.map((b) => b.url));
  }
}

export async function uploadImageToBlob(
  file: File,
  folder: "projects" | "profile"
): Promise<string> {
  const extFromType = file.type.split("/")[1]?.replace("svg+xml", "svg") || "webp";
  const safeBase = file.name
    .replace(/\.[^.]+$/, "")
    .toLowerCase()
    .replace(/[^a-z0-9-_]/g, "-")
    .slice(0, 40) || "image";

  const pathname = `portfolio/${folder}/${safeBase}-${Date.now()}.${extFromType}`;

  const blob = await put(pathname, file, {
    access: "public",
    addRandomSuffix: true,
    contentType: file.type || "image/webp",
  });

  return blob.url;
}
