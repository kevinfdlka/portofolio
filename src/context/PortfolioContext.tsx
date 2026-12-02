"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { defaultPortfolioData, type PortfolioData } from "@/data/portfolio";
import {
  clearStoredPortfolio,
  loadStoredPortfolio,
  saveStoredPortfolio,
} from "@/lib/storage";

export type StorageMode = "cloud" | "local" | "default";

interface PortfolioContextValue {
  data: PortfolioData;
  isCustomized: boolean;
  isHydrated: boolean;
  blobConfigured: boolean;
  storageMode: StorageMode;
  updatePortfolio: (
    next: PortfolioData
  ) => Promise<{ storage: "vercel-blob" | "local-fallback" }>;
  resetPortfolio: () => Promise<void>;
}

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

function mergeSafe(stored: Partial<PortfolioData>): PortfolioData {
  return {
    ...defaultPortfolioData,
    ...stored,
    profile: { ...defaultPortfolioData.profile, ...(stored.profile ?? {}) },
    biodata: { ...defaultPortfolioData.biodata, ...(stored.biodata ?? {}) },
    footer: { ...defaultPortfolioData.footer, ...(stored.footer ?? {}) },
    skills: Array.isArray(stored.skills)
      ? stored.skills
      : defaultPortfolioData.skills,
    services: Array.isArray(stored.services)
      ? stored.services
      : defaultPortfolioData.services,
    projects: Array.isArray(stored.projects)
      ? stored.projects
      : defaultPortfolioData.projects,
    timeline: Array.isArray(stored.timeline)
      ? stored.timeline
      : defaultPortfolioData.timeline,
  };
}

export function PortfolioProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<PortfolioData>(defaultPortfolioData);
  const [isCustomized, setIsCustomized] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);
  const [blobConfigured, setBlobConfigured] = useState(false);
  const [storageMode, setStorageMode] = useState<StorageMode>("default");

  useEffect(() => {
    let active = true;

    async function hydrate() {
      try {
        const res = await fetch("/api/portfolio", { cache: "no-store" });
        if (res.ok) {
          const json = (await res.json()) as {
            data?: PortfolioData;
            source?: "cloud" | "default";
            blobConfigured?: boolean;
          };

          if (!active) return;

          const hasBlob = Boolean(json.blobConfigured);
          setBlobConfigured(hasBlob);

          if (json.source === "cloud" && json.data) {
            setData(mergeSafe(json.data));
            setIsCustomized(true);
            setStorageMode("cloud");
            await clearStoredPortfolio();
            return;
          }

          if (hasBlob) {
            setData(defaultPortfolioData);
            setIsCustomized(false);
            setStorageMode("default");
            return;
          }
        }
      } catch {
        // Fallback ke penyimpanan lokal browser jika API tidak terjangkau
      }

      // Fallback lokal hanya ketika Vercel Blob belum aktif
      try {
        const stored = await loadStoredPortfolio();
        if (!active) return;
        if (stored && stored.profile && Array.isArray(stored.projects)) {
          setData(mergeSafe(stored));
          setIsCustomized(true);
          setStorageMode("local");
        }
      } catch {
        // ignore
      }
    }

    void hydrate().finally(() => {
      if (active) setIsHydrated(true);
    });

    return () => {
      active = false;
    };
  }, []);

  const updatePortfolio = useCallback(async (next: PortfolioData) => {
    const res = await fetch("/api/portfolio", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(next),
    });

    const payload = (await res.json().catch(() => ({}))) as {
      ok?: boolean;
      storage?: "vercel-blob" | "local-fallback";
      blobConfigured?: boolean;
      error?: string;
    };

    if (!res.ok) {
      throw new Error(payload.error || "Gagal menyimpan perubahan.");
    }

    setData(next);
    setIsCustomized(true);

    if (payload.storage === "vercel-blob") {
      setBlobConfigured(true);
      setStorageMode("cloud");
      await clearStoredPortfolio();
      return { storage: "vercel-blob" as const };
    }

    setBlobConfigured(false);
    setStorageMode("local");
    await saveStoredPortfolio(next);
    return { storage: "local-fallback" as const };
  }, []);

  const resetPortfolio = useCallback(async () => {
    const res = await fetch("/api/portfolio", { method: "DELETE" });
    if (!res.ok) {
      const payload = (await res.json().catch(() => ({}))) as {
        error?: string;
      };
      throw new Error(payload.error || "Gagal mereset data.");
    }

    await clearStoredPortfolio();
    setData(defaultPortfolioData);
    setIsCustomized(false);
    setStorageMode("default");
  }, []);

  return (
    <PortfolioContext.Provider
      value={{
        data,
        isCustomized,
        isHydrated,
        blobConfigured,
        storageMode,
        updatePortfolio,
        resetPortfolio,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  const ctx = useContext(PortfolioContext);
  if (!ctx) {
    throw new Error("usePortfolio harus digunakan di dalam PortfolioProvider");
  }
  return ctx;
}
