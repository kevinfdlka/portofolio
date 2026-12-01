"use client";

import { usePortfolio } from "@/context/PortfolioContext";

export function Footer() {
  const { data } = usePortfolio();

  return (
    <footer className="border-t border-[#E5E5E5] bg-[#FAFAFA] py-10 transition-colors duration-300 dark:border-[#262626] dark:bg-[#000000]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
        <div>
          <p className="text-sm font-medium text-[#111111] dark:text-[#F5F5F5]">
            &copy; {data.footer.copyrightYear} {data.footer.copyrightHolder}. Santai tapi tetap serius soal kualitas.
          </p>
          <p className="mt-1 font-mono text-xs text-[#737373] dark:text-[#A3A3A3]">
            {data.footer.tagline}
          </p>
        </div>

        <div className="flex items-center gap-4 font-mono text-xs text-[#525252] dark:text-[#A3A3A3]">
          <a
            href="#top"
            className="transition-colors hover:text-[#EA580C] dark:hover:text-[#F97316]"
          >
            Balik ke atas ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
