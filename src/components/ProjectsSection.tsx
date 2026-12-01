"use client";

import { useState } from "react";
import Image from "next/image";
import {
  CheckCircle2,
  Code2,
  ExternalLink,
  Maximize2,
  Sparkles,
  X,
} from "lucide-react";
import { usePortfolio } from "@/context/PortfolioContext";
import type { ProjectItem } from "@/data/portfolio";

export function ProjectsSection() {
  const { data } = usePortfolio();
  const [previewProject, setPreviewProject] = useState<ProjectItem | null>(null);

  return (
    <section
      id="projects"
      className="scroll-mt-20 border-y border-slate-200/80 bg-white py-20 dark:border-slate-800/80 dark:bg-slate-900/35"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
              Featured Projects
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              Studi Kasus & Solusi Produksi
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base dark:text-slate-400">
              Implementasi nyata sistem ERP, manajemen transaksi finansial, kontrol akses berbasis role, hingga pemantauan infrastruktur IT.
            </p>
          </div>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Menampilkan {data.projects.length} proyek unggulan
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {data.projects.map((project) => {
            const isDataOrExternal =
              project.image.startsWith("data:") ||
              project.image.startsWith("http://") ||
              project.image.startsWith("https://");

            return (
              <article
                key={project.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-slate-50/50 transition-all hover:border-indigo-300 hover:shadow-md hover:shadow-indigo-500/5 dark:border-slate-800 dark:bg-slate-950 dark:hover:border-indigo-500/40"
              >
                {/* Project Visual */}
                <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-slate-200 bg-slate-900 dark:border-slate-800">
                  {project.image ? (
                    <Image
                      src={project.image}
                      alt={`Pratinjau ${project.title}`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      unoptimized={isDataOrExternal}
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-slate-900 text-xs text-slate-400">
                      Belum ada gambar proyek
                    </div>
                  )}

                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    <span className="rounded-full bg-slate-950/75 px-2.5 py-1 text-[11px] font-medium text-slate-100 backdrop-blur-sm">
                      {project.category}
                    </span>
                    <span className="rounded-full bg-indigo-600/90 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
                      {project.year}
                    </span>
                  </div>

                  {project.image && (
                    <button
                      type="button"
                      onClick={() => setPreviewProject(project)}
                      aria-label={`Perbesar gambar ${project.title}`}
                      className="absolute right-3 bottom-3 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-slate-950/70 text-slate-200 opacity-0 backdrop-blur-sm transition-opacity hover:bg-slate-950 group-hover:opacity-100 focus-visible:opacity-100"
                    >
                      <Maximize2 className="h-4 w-4" />
                    </button>
                  )}
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
                    {project.title}
                  </h3>

                  <div className="mt-4 space-y-3 text-sm leading-relaxed">
                    <div className="rounded-xl border border-slate-200/80 bg-white p-3.5 dark:border-slate-800/80 dark:bg-slate-900/60">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        Masalah
                      </p>
                      <p className="mt-1 text-slate-700 dark:text-slate-300">
                        {project.problem}
                      </p>
                    </div>

                    <div className="rounded-xl border border-indigo-100 bg-indigo-50/40 p-3.5 dark:border-indigo-500/20 dark:bg-indigo-950/20">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                        Solusi
                      </p>
                      <p className="mt-1 text-slate-700 dark:text-slate-300">
                        {project.solution}
                      </p>
                    </div>
                  </div>

                  {project.impact && (
                    <div className="mt-3.5 flex items-start gap-2 rounded-lg bg-emerald-50/70 px-3 py-2 text-xs font-medium text-emerald-800 dark:bg-emerald-950/30 dark:text-emerald-300">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                      <span>{project.impact}</span>
                    </div>
                  )}

                  {/* Tech Stack Badges */}
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-slate-200 bg-white px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-200/80 pt-5 dark:border-slate-800/80">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-indigo-700 sm:flex-none"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span>Live Demo</span>
                    </a>
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-400 hover:bg-slate-50 sm:flex-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-600 dark:hover:bg-slate-800"
                    >
                      <Code2 className="h-3.5 w-3.5" />
                      <span>Source Code</span>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Image Preview Modal */}
      {previewProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Pratinjau ${previewProject.title}`}
          onClick={() => setPreviewProject(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-slate-700 bg-slate-900 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-slate-800 px-4 py-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-white">
                <Sparkles className="h-4 w-4 text-indigo-400" />
                <span>{previewProject.title}</span>
              </div>
              <button
                type="button"
                onClick={() => setPreviewProject(null)}
                aria-label="Tutup pratinjau"
                className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-800 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="relative aspect-[16/9] w-full bg-slate-950">
              <Image
                src={previewProject.image}
                alt={previewProject.title}
                fill
                unoptimized={
                  previewProject.image.startsWith("data:") ||
                  previewProject.image.startsWith("http")
                }
                className="object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
