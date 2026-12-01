"use client";

import Link from "next/link";
import { Settings2 } from "lucide-react";
import { usePortfolio } from "@/context/PortfolioContext";

export function Footer() {
  const { data } = usePortfolio();

  return (
    <footer className="border-t border-slate-200/80 bg-slate-50 py-10 dark:border-slate-800/80 dark:bg-slate-950">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
        <div>
          <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
            &copy; {data.footer.copyrightYear} {data.footer.copyrightHolder}. Seluruh hak cipta dilindungi.
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {data.footer.tagline}
          </p>
        </div>

        <div className="flex items-center gap-4 text-xs font-medium text-slate-500 dark:text-slate-400">
          <a href="#top" className="transition-colors hover:text-indigo-600 dark:hover:text-indigo-400">
            Kembali ke atas
          </a>
          <span aria-hidden="true">•</span>
          <Link
            href="/admin"
            className="inline-flex items-center gap-1 transition-colors hover:text-indigo-600 dark:hover:text-indigo-400"
          >
            <Settings2 className="h-3.5 w-3.5" />
            <span>Panel Admin</span>
          </Link>
        </div>
      </div>
    </footer>
  );
}
