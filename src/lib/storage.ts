import type { PortfolioData } from "@/data/portfolio";

const DB_NAME = "portfolio_cms_db";
const STORE_NAME = "portfolio_state";
const STATE_KEY = "custom_portfolio_data";
const FALLBACK_LS_KEY = "portfolio_cms_fallback_v1";

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === "undefined" || !("indexedDB" in window)) {
      reject(new Error("IndexedDB tidak tersedia"));
      return;
    }

    const request = window.indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () =>
      reject(request.error ?? new Error("Gagal membuka IndexedDB"));
  });
}

export async function loadStoredPortfolio(): Promise<PortfolioData | null> {
  if (typeof window === "undefined") return null;

  try {
    const db = await openDatabase();
    return await new Promise<PortfolioData | null>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readonly");
      const store = tx.objectStore(STORE_NAME);
      const req = store.get(STATE_KEY);
      req.onsuccess = () => {
        resolve((req.result as PortfolioData | undefined) ?? null);
      };
      req.onerror = () => reject(req.error);
    });
  } catch {
    try {
      const raw = window.localStorage.getItem(FALLBACK_LS_KEY);
      return raw ? (JSON.parse(raw) as PortfolioData) : null;
    } catch {
      return null;
    }
  }
}

export async function saveStoredPortfolio(data: PortfolioData): Promise<void> {
  if (typeof window === "undefined") return;

  try {
    const db = await openDatabase();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readwrite");
      const store = tx.objectStore(STORE_NAME);
      const req = store.put(data, STATE_KEY);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  } catch {
    window.localStorage.setItem(FALLBACK_LS_KEY, JSON.stringify(data));
  }
}

export async function clearStoredPortfolio(): Promise<void> {
  if (typeof window === "undefined") return;

  try {
    const db = await openDatabase();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readwrite");
      const store = tx.objectStore(STORE_NAME);
      const req = store.delete(STATE_KEY);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  } catch {
    // ignore
  }

  try {
    window.localStorage.removeItem(FALLBACK_LS_KEY);
  } catch {
    // ignore
  }
}

/**
 * Mengompresi gambar hasil upload di sisi klien agar tetap ringan (hemat bandwidth Vercel Hobby).
 */
export async function compressImageFile(
  file: File,
  maxWidth = 1200,
  quality = 0.82
): Promise<{ dataUrl: string; sizeKb: number }> {
  if (!file.type.startsWith("image/")) {
    throw new Error("File harus berupa gambar (PNG, JPG, WebP, atau SVG).");
  }

  if (file.type === "image/svg+xml") {
    const dataUrl = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = () => reject(new Error("Gagal membaca file SVG."));
      reader.readAsDataURL(file);
    });
    return {
      dataUrl,
      sizeKb: Math.max(1, Math.round((dataUrl.length * 3) / 4 / 1024)),
    };
  }

  const imageBitmapUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new window.Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error("Gagal memuat gambar untuk kompresi."));
      el.src = imageBitmapUrl;
    });

    const scale = img.width > maxWidth ? maxWidth / img.width : 1;
    const width = Math.max(1, Math.round(img.width * scale));
    const height = Math.max(1, Math.round(img.height * scale));

    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      throw new Error("Canvas context tidak tersedia.");
    }

    ctx.drawImage(img, 0, 0, width, height);

    let dataUrl = canvas.toDataURL("image/webp", quality);
    if (!dataUrl.startsWith("data:image/webp")) {
      dataUrl = canvas.toDataURL("image/jpeg", quality);
    }

    const sizeKb = Math.max(1, Math.round((dataUrl.length * 3) / 4 / 1024));
    return { dataUrl, sizeKb };
  } finally {
    URL.revokeObjectURL(imageBitmapUrl);
  }
}

async function dataUrlToFile(dataUrl: string, baseName: string): Promise<File> {
  const res = await fetch(dataUrl);
  const blob = await res.blob();
  const ext = blob.type.split("/")[1]?.replace("svg+xml", "svg") || "webp";
  return new File([blob], `${baseName}.${ext}`, { type: blob.type });
}

/**
 * Mengompresi gambar lalu mengunggahnya ke Vercel Blob melalui /api/upload.
 * Jika Vercel Blob belum dihubungkan (mis. saat dev lokal), otomatis fallback ke dataUrl lokal.
 */
export async function uploadImageAsset(
  file: File,
  folder: "projects" | "profile",
  maxWidth = 1200,
  quality = 0.82
): Promise<{
  url: string;
  sizeKb: number;
  storage: "vercel-blob" | "local-fallback";
}> {
  const { dataUrl, sizeKb } = await compressImageFile(file, maxWidth, quality);
  const baseName =
    file.name
      .replace(/\.[^.]+$/, "")
      .toLowerCase()
      .replace(/[^a-z0-9-_]/g, "-") || "upload";

  const compressedFile = await dataUrlToFile(dataUrl, baseName);
  const formData = new FormData();
  formData.append("file", compressedFile);
  formData.append("folder", folder);

  const response = await fetch("/api/upload", {
    method: "POST",
    body: formData,
  });

  const payload = (await response.json().catch(() => ({}))) as {
    ok?: boolean;
    url?: string | null;
    storage?: "vercel-blob" | "local-fallback";
    sizeKb?: number;
    error?: string;
  };

  if (!response.ok) {
    throw new Error(payload.error || "Gagal mengunggah gambar ke server.");
  }

  if (payload.storage === "vercel-blob" && payload.url) {
    return {
      url: payload.url,
      sizeKb: payload.sizeKb ?? sizeKb,
      storage: "vercel-blob",
    };
  }

  return {
    url: dataUrl,
    sizeKb,
    storage: "local-fallback",
  };
}

/**
 * Menghasilkan isi file src/data/portfolio.ts yang valid & siap di-commit ke Git/Vercel.
 */
export function generatePortfolioTsFile(data: PortfolioData): string {
  const serialized = JSON.stringify(data, null, 2);
  return `export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  items: string[];
}

export interface ServiceItem {
  id: string;
  title: string;
  badge: string;
  description: string;
  deliverables: string[];
  waPrompt: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  year: string;
  image: string;
  gallery?: string[];
  problem: string;
  solution: string;
  impact?: string;
  techStack: string[];
  liveUrl: string;
  repoUrl: string;
}

export interface TimelineItem {
  id: string;
  type: "experience" | "certification";
  title: string;
  organization: string;
  period: string;
  description: string;
  highlights?: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  period: string;
  note?: string;
}

export interface BiodataInfo {
  photo: string;
  summary: string;
  openToRoles: string[];
  details: Array<{ label: string; value: string }>;
  education: EducationItem[];
}

export interface PortfolioData {
  profile: {
    brandName: string;
    fullName: string;
    role: string;
    availability: string;
    location: string;
    headline: string;
    subheadline: string;
    aboutParagraphs: [string, string];
    email: string;
    whatsappNumber: string;
    githubUrl: string;
    linkedinUrl: string;
    highlights: Array<{ label: string; value: string }>;
  };
  skills: SkillCategory[];
  services: ServiceItem[];
  projects: ProjectItem[];
  timeline: TimelineItem[];
  biodata: BiodataInfo;
  footer: {
    copyrightHolder: string;
    copyrightYear: string;
    tagline: string;
  };
}

export const defaultPortfolioData: PortfolioData = ${serialized};
`;
}

export function triggerFileDownload(
  filename: string,
  content: string,
  mimeType: string
): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
