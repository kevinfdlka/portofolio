"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, Settings2, X } from "lucide-react";
import { usePortfolio } from "@/context/PortfolioContext";
import { ThemeToggle } from "@/components/ThemeToggle";

const NAV_ITEMS = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const { data } = usePortfolio();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#E5E5E5] bg-[#FFFFFF]/90 backdrop-blur-md transition-colors duration-300 dark:border-[#262626] dark:bg-[#000000]/90">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <a
          href="#top"
          className="group inline-flex items-center gap-2.5 text-sm font-bold tracking-tight text-[#111111] dark:text-[#F5F5F5]"
        >
          <span className="h-2.5 w-2.5 rounded-xs bg-[#EA580C] transition-transform duration-200 group-hover:rotate-45" />
          <span className="font-mono text-sm tracking-tight">
            {data.profile.brandName}
          </span>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Navigasi utama" className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg px-3.5 py-2 text-sm font-medium text-[#525252] transition-colors duration-200 hover:bg-[#F5F5F5] hover:text-[#111111] dark:text-[#A3A3A3] dark:hover:bg-[#141414] dark:hover:text-[#F5F5F5]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E5E5] bg-[#FAFAFA] px-3 py-1.5 font-mono text-xs font-medium text-[#111111] transition-colors duration-200 hover:border-[#EA580C] hover:text-[#EA580C] dark:border-[#262626] dark:bg-[#0D0D0D] dark:text-[#F5F5F5] dark:hover:border-[#EA580C] dark:hover:text-[#F97316]"
            title="Panel Admin untuk upload gambar proyek & edit informasi"
          >
            <Settings2 className="h-3.5 w-3.5" />
            <span>Admin</span>
          </Link>

          <ThemeToggle />

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu navigasi"
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E5E5E5] bg-[#FFFFFF] text-[#111111] transition-colors duration-200 hover:border-[#111111] md:hidden dark:border-[#262626] dark:bg-[#0D0D0D] dark:text-[#F5F5F5] dark:hover:border-[#F5F5F5]"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#E5E5E5] bg-[#FFFFFF] px-4 py-3 transition-colors duration-300 md:hidden dark:border-[#262626] dark:bg-[#000000]">
          <nav className="flex flex-col gap-1" aria-label="Navigasi mobile">
            {NAV_ITEMS.map((item, idx) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium text-[#111111] transition-colors hover:bg-[#F5F5F5] dark:text-[#F5F5F5] dark:hover:bg-[#141414]"
              >
                <span>{item.label}</span>
                <span className="font-mono text-[11px] text-[#737373]">
                  0{idx + 1}
                </span>
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
