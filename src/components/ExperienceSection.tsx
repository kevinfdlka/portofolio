"use client";

import { useState } from "react";
import { Award, Briefcase } from "lucide-react";
import { usePortfolio } from "@/context/PortfolioContext";
import { AnimatedAvatar } from "@/components/AnimatedAvatar";

type FilterType = "all" | "experience" | "certification";

export function ExperienceSection() {
  const { data } = usePortfolio();
  const [filter, setFilter] = useState<FilterType>("all");

  const items = data.timeline.filter((item) =>
    filter === "all" ? true : item.type === filter
  );

  return (
    <section
      id="experience"
      className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <div className="max-w-xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#EA580C]">
            04 / Experience & Certifications
          </p>
          <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#111111] sm:text-3xl dark:text-[#F5F5F5]">
            Pengalaman Kerja & Sertifikasi
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#525252] sm:text-base dark:text-[#A3A3A3]">
            Rekam jejak pengembangan aplikasi enterprise serta validasi kompetensi teknis.
          </p>
        </div>

        <div className="flex flex-col items-start gap-4 sm:items-end">
          <AnimatedAvatar variant="experience" size="sm" showCaption />

          {/* Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter pengalaman dan sertifikasi"
            className="inline-flex rounded-xl border border-[#E5E5E5] bg-[#FFFFFF] p-1 transition-colors duration-300 dark:border-[#262626] dark:bg-[#0D0D0D]"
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
                className={`rounded-lg px-3 py-1.5 font-mono text-xs font-medium transition-colors duration-200 ${
                  filter === tab.id
                    ? "bg-[#111111] text-[#FFFFFF] dark:bg-[#F5F5F5] dark:text-[#000000]"
                    : "text-[#525252] hover:text-[#111111] dark:text-[#A3A3A3] dark:hover:text-[#F5F5F5]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Minimalist Vertical Timeline */}
      <div className="relative pl-7 sm:pl-9">
        <div
          aria-hidden="true"
          className="absolute top-2 bottom-2 left-2.5 w-px bg-[#E5E5E5] sm:left-3.5 dark:bg-[#262626]"
        />

        <div className="space-y-6">
          {items.map((item) => {
            const isExp = item.type === "experience";
            return (
              <div key={item.id} className="relative">
                <span
                  aria-hidden="true"
                  className={`absolute -left-[25px] top-6 flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#FAFAFA] sm:-left-[29px] dark:border-[#000000] ${
                    isExp
                      ? "bg-[#EA580C] text-[#FFFFFF]"
                      : "bg-[#111111] text-[#FFFFFF] dark:bg-[#F5F5F5] dark:text-[#000000]"
                  }`}
                >
                  {isExp ? (
                    <Briefcase className="h-2.5 w-2.5" />
                  ) : (
                    <Award className="h-2.5 w-2.5" />
                  )}
                </span>

                <div className="rounded-2xl border border-[#E5E5E5] bg-[#FFFFFF] p-6 transition-colors duration-300 hover:border-[#111111] dark:border-[#262626] dark:bg-[#0D0D0D] dark:hover:border-[#525252]">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span
                        className={`rounded-md px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider ${
                          isExp
                            ? "bg-[#EA580C]/10 text-[#EA580C]"
                            : "border border-[#E5E5E5] bg-[#FAFAFA] text-[#525252] dark:border-[#262626] dark:bg-[#141414] dark:text-[#D4D4D4]"
                        }`}
                      >
                        {isExp ? "Pengalaman" : "Sertifikasi"}
                      </span>
                      <span className="text-xs font-semibold text-[#525252] dark:text-[#A3A3A3]">
                        {item.organization}
                      </span>
                    </div>
                    <span className="font-mono text-xs text-[#737373] dark:text-[#A3A3A3]">
                      {item.period}
                    </span>
                  </div>

                  <h3 className="mt-3 text-base font-bold text-[#111111] sm:text-lg dark:text-[#F5F5F5]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#525252] dark:text-[#A3A3A3]">
                    {item.description}
                  </p>

                  {item.highlights && item.highlights.length > 0 && (
                    <ul className="mt-4 space-y-1.5 border-t border-[#E5E5E5] pt-4 dark:border-[#262626]">
                      {item.highlights.map((hl) => (
                        <li
                          key={hl}
                          className="flex items-start gap-2.5 text-xs text-[#525252] sm:text-sm dark:text-[#D4D4D4]"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-xs bg-[#EA580C]" />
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
