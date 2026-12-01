"use client";

import { Database, Layout, Server } from "lucide-react";
import { usePortfolio } from "@/context/PortfolioContext";

function getCategoryIcon(id: string) {
  if (id.includes("backend")) return Database;
  if (id.includes("frontend")) return Layout;
  return Server;
}

export function AboutSkillsSection() {
  const { data } = usePortfolio();
  const { profile, skills } = data;

  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
      {/* About Section */}
      <div id="about" className="scroll-mt-20">
        <div className="flex flex-col gap-8 lg:grid lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
              Tentang Saya
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              Fokus pada ketahanan sistem & efisiensi bisnis
            </h2>
          </div>
          <div className="space-y-4 text-base leading-relaxed text-slate-600 lg:col-span-8 dark:text-slate-400">
            <p>{profile.aboutParagraphs[0]}</p>
            <p>{profile.aboutParagraphs[1]}</p>
          </div>
        </div>
      </div>

      {/* Core Tech Stack */}
      <div id="skills" className="mt-20 scroll-mt-20 border-t border-slate-200/80 pt-16 dark:border-slate-800/80">
        <div className="mb-10 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
            Core Tech Stack
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
            Keahlian Teknis & Infrastruktur
          </h2>
          <p className="mt-2 text-sm text-slate-600 sm:text-base dark:text-slate-400">
            Teknologi utama yang saya gunakan untuk membangun aplikasi produksi yang cepat, terstruktur, dan siap diskalakan.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {skills.map((category) => {
            const Icon = getCategoryIcon(category.id);
            return (
              <div
                key={category.id}
                className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-colors hover:border-indigo-300 dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-indigo-500/40"
              >
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950/70 dark:text-indigo-400">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                      {category.title}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {category.subtitle}
                    </p>
                  </div>
                </div>

                <div className="mt-2 flex flex-wrap gap-2">
                  {category.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300"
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
