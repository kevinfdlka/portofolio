"use client";

import { Database, Layout, Server } from "lucide-react";
import { usePortfolio } from "@/context/PortfolioContext";
import { AnimatedAvatar } from "@/components/AnimatedAvatar";

function getCategoryIcon(id: string) {
  if (id.includes("backend")) return Database;
  if (id.includes("frontend")) return Layout;
  return Server;
}

export function AboutSkillsSection() {
  const { data } = usePortfolio();
  const { profile, skills } = data;

  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
      {/* 01 / ABOUT */}
      <div id="about" className="scroll-mt-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between gap-6 lg:col-span-4">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#EA580C]">
                01 / Kenalan Dulu
              </p>
              <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#111111] sm:text-3xl dark:text-[#F5F5F5]">
                Kerja rapi, sistem aman, tampilan tetap asik
              </h2>
            </div>

            <div>
              <AnimatedAvatar variant="about" size="md" showCaption />
            </div>
          </div>

          <div className="flex flex-col justify-center space-y-5 border-t border-[#E5E5E5] pt-6 text-base leading-relaxed text-[#525252] lg:col-span-8 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-12 dark:border-[#262626] dark:text-[#A3A3A3]">
            <p className="text-[#111111] dark:text-[#F5F5F5]">
              {profile.aboutParagraphs[0]}
            </p>
            <p>{profile.aboutParagraphs[1]}</p>
          </div>
        </div>
      </div>

      {/* 02 / CORE TECH STACK */}
      <div
        id="skills"
        className="mt-24 scroll-mt-20 border-t border-[#E5E5E5] pt-20 transition-colors duration-300 dark:border-[#262626]"
      >
        <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#EA580C]">
              02 / Senjata Andalan
            </p>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#111111] sm:text-3xl dark:text-[#F5F5F5]">
              Skill Teknis & Tools Harian
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#525252] sm:text-base dark:text-[#A3A3A3]">
              Stack yang biasa gue pake buat bikin aplikasi ngebut, desain rapi, dan sistem kantor jalan terus tanpa drama.
            </p>
          </div>

          <AnimatedAvatar variant="skills" size="sm" showCaption />
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {skills.map((category, idx) => {
            const Icon = getCategoryIcon(category.id);
            return (
              <div
                key={category.id}
                className="flex flex-col rounded-2xl border border-[#E5E5E5] bg-[#FFFFFF] p-6 transition-colors duration-300 hover:border-[#111111] dark:border-[#262626] dark:bg-[#0D0D0D] dark:hover:border-[#525252]"
              >
                <div className="mb-5 flex items-start justify-between gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E5E5E5] bg-[#FAFAFA] text-[#EA580C] dark:border-[#262626] dark:bg-[#141414]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-mono text-[11px] text-[#737373]">
                    0{idx + 1}
                  </span>
                </div>

                <h3 className="text-base font-bold text-[#111111] dark:text-[#F5F5F5]">
                  {category.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#737373] dark:text-[#A3A3A3]">
                  {category.subtitle}
                </p>

                <div className="mt-5 flex flex-wrap gap-2 border-t border-[#E5E5E5] pt-5 dark:border-[#262626]">
                  {category.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-[#E5E5E5] bg-[#FAFAFA] px-2.5 py-1 font-mono text-[11px] font-medium text-[#111111] dark:border-[#262626] dark:bg-[#141414] dark:text-[#E5E5E5]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
