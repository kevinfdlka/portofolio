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

interface PortfolioContextValue {
  data: PortfolioData;
  isCustomized: boolean;
  isHydrated: boolean;
  updatePortfolio: (next: PortfolioData) => Promise<void>;
  resetPortfolio: () => Promise<void>;
}

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

export function PortfolioProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<PortfolioData>(defaultPortfolioData);
  const [isCustomized, setIsCustomized] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    let active = true;
    loadStoredPortfolio()
      .then((stored) => {
        if (!active) return;
        if (stored && stored.profile && Array.isArray(stored.projects)) {
          setData({
            ...defaultPortfolioData,
            ...stored,
            profile: { ...defaultPortfolioData.profile, ...stored.profile },
            biodata: {
              ...defaultPortfolioData.biodata,
              ...(stored.biodata ?? {}),
            },
            footer: { ...defaultPortfolioData.footer, ...(stored.footer ?? {}) },
          });
          setIsCustomized(true);
        }
      })
      .finally(() => {
        if (active) setIsHydrated(true);
      });

    return () => {
      active = false;
    };
  }, []);

  const updatePortfolio = useCallback(async (next: PortfolioData) => {
    setData(next);
    setIsCustomized(true);
    await saveStoredPortfolio(next);
  }, []);

  const resetPortfolio = useCallback(async () => {
    await clearStoredPortfolio();
    setData(defaultPortfolioData);
    setIsCustomized(false);
  }, []);

  return (
    <PortfolioContext.Provider
      value={{
        data,
        isCustomized,
        isHydrated,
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
