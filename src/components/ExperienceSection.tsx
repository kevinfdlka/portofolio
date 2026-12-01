"use client";

import { useState } from "react";
import { Award, Briefcase } from "lucide-react";
import { usePortfolio } from "@/context/PortfolioContext";

type FilterType = "all" | "experience" | "certification";

export function ExperienceSection() {
  const { data } = usePortfolio();
  const [filter, setFilter] = useState<FilterType>("all");

  const items = data.timeline.filter((item) =>
    filter === "all" ? true : item.type === filter
  );

  return (
    <section id="experience" className="scroll-mt-20 mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
            Experience & Certifications
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
            Pengalaman Kerja & Sertifikasi
          </h2>
          <p className="mt-2 text-sm text-slate-600 sm:text-base dark:text-slate-400">
            Rekam jejak pengembangan aplikasi enterprise serta validasi kompetensi teknis.
          </p>
        </div>

        {/* Filter Pills */}
        <div
          role="tablist"
          aria-label="Filter pengalaman dan sertifikasi"
          className="inline-flex rounded-xl border border-slate-200 bg-white p-1 dark:border-slate-800 dark:bg-slate-900"
        >
          {(
            [
              { id: "all", label: "Semua" },
              { id: "experience", label: "Pengalaman" },
              { id: "certification", label: "Sertifikasi" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={filter === tab.id}
              onClick={() => setFilter(tab.id)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                filter === tab.id
                  ? "bg-indigo-600 text-white"
                  : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Vertical Timeline */}
      <div className="relative pl-6 sm:pl-8">
        <div
          aria-hidden="true"
          className="absolute top-2 bottom-2 left-2.5 w-px bg-slate-200 sm:left-3.5 dark:bg-slate-800"
        />

        <div className="space-y-6">
          {items.map((item) => {
            const isExp = item.type === "experience";
            return (
              <div key={item.id} className="relative">
                {/* Timeline Dot */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-[22px] top-6 flex h-5 w-5 items-center justify-center rounded-full border-2 border-slate-50 sm:-left-[26px] dark:border-slate-950 ${
                    isExp
                      ? "bg-indigo-600 text-white"
                      : "bg-emerald-600 text-white"
                  }`}
                >
                  {isExp ? (
                    <Briefcase className="h-2.5 w-2.5" />
                  ) : (
                    <Award className="h-2.5 w-2.5" />
                  )}
                </span>

                <div className="rounded-2xl border border-slate-200 bg-white p-6 transition-colors hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-slate-700">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                          isExp
                            ? "bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300"
                            : "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300"
                        }`}
                      >
                        {isExp ? "Pengalaman Kerja" : "Sertifikasi"}
                      </span>
                      <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        {item.organization}
                      </span>
                    </div>
                    <span className="font-mono text-xs font-medium text-slate-500 dark:text-slate-400">
                      {item.period}
                    </span>
                  </div>

                  <h3 className="mt-3 text-base font-bold text-slate-900 sm:text-lg dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {item.description}
                  </p>

                  {item.highlights && item.highlights.length > 0 && (
                    <ul className="mt-3.5 space-y-1.5 border-t border-slate-100 pt-3.5 dark:border-slate-800/80">
                      {item.highlights.map((hl) => (
                        <li
                          key={hl}
                          className="flex items-start gap-2 text-xs text-slate-600 sm:text-sm dark:text-slate-300"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500" />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
