"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Maximize2,
  X,
} from "lucide-react";
import { usePortfolio } from "@/context/PortfolioContext";
import type { ProjectItem } from "@/data/portfolio";
import { AnimatedAvatar } from "@/components/AnimatedAvatar";

export function ProjectsSection() {
  const { data } = usePortfolio();
  const [previewProject, setPreviewProject] = useState<ProjectItem | null>(null);

  return (
    <section
      id="projects"
      className="scroll-mt-20 border-y border-[#E5E5E5] bg-[#FFFFFF] py-20 transition-colors duration-300 sm:py-24 dark:border-[#262626] dark:bg-[#000000]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header + Animated Avatar */}
        <div className="mb-14 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#EA580C]">
              03 / Featured Projects
            </p>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#111111] sm:text-3xl dark:text-[#F5F5F5]">
              Studi Kasus & Sistem Produksi
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#525252] sm:text-base dark:text-[#A3A3A3]">
              Implementasi nyata aplikasi web, manajemen sistem operasional, kontrol akses berbasis role, hingga sistem helpdesk IT Support.
            </p>
          </div>

          <AnimatedAvatar variant="projects" size="sm" showCaption />
        </div>

        {/* Editorial Case Study List */}
        <div className="space-y-8">
          {data.projects.map((project, idx) => {
            const isDataOrExternal =
              project.image.startsWith("data:") ||
              project.image.startsWith("http://") ||
              project.image.startsWith("https://");

            return (
              <article
                key={project.id}
                className="group grid overflow-hidden rounded-2xl border border-[#E5E5E5] bg-[#FAFAFA] transition-colors duration-300 hover:border-[#111111] lg:grid-cols-12 dark:border-[#262626] dark:bg-[#0D0D0D] dark:hover:border-[#525252]"
              >
                {/* Visual Preview Column */}
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#E5E5E5] bg-[#0D0D0D] lg:col-span-5 lg:aspect-auto lg:min-h-[320px] lg:border-r lg:border-b-0 dark:border-[#262626]">
                  {project.image ? (
                    <Image
                      src={project.image}
                      alt={`Pratinjau ${project.title}`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      unoptimized={isDataOrExternal}
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center font-mono text-xs text-[#737373]">
                      Belum ada gambar proyek
                    </div>
                  )}

                  <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
                    <span className="rounded-md border border-[#262626] bg-[#000000]/85 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#F5F5F5] backdrop-blur-sm">
                      CASE 0{idx + 1}
                    </span>
                    <span className="rounded-md bg-[#EA580C] px-2.5 py-1 font-mono text-[10px] font-semibold text-[#FFFFFF]">
                      {project.year}
                    </span>
                  </div>

                  {project.image && (
                    <button
                      type="button"
                      onClick={() => setPreviewProject(project)}
                      aria-label={`Perbesar gambar ${project.title}`}
                      className="absolute right-3.5 bottom-3.5 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#262626] bg-[#000000]/80 text-[#F5F5F5] opacity-0 backdrop-blur-sm transition-opacity hover:border-[#EA580C] hover:text-[#EA580C] group-hover:opacity-100 focus-visible:opacity-100"
                    >
                      <Maximize2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>

                {/* Details Column */}
                <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
                  <div>
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#EA580C]">
                      {project.category}
                    </p>
                    <h3 className="mt-2 text-xl font-bold tracking-tight text-[#111111] dark:text-[#F5F5F5]">
                      {project.title}
                    </h3>

                    {/* Problem & Solution Grid */}
                    <div className="mt-5 grid gap-4 border-y border-[#E5E5E5] py-5 sm:grid-cols-2 dark:border-[#262626]">
                      <div>
                        <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[#737373]">
                          Masalah
                        </p>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#525252] dark:text-[#A3A3A3]">
                          {project.problem}
                        </p>
                      </div>
                      <div className="sm:border-l sm:border-[#E5E5E5] sm:pl-4 dark:sm:border-[#262626]">
                        <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[#EA580C]">
                          Solusi
                        </p>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#111111] dark:text-[#E5E5E5]">
                          {project.solution}
                        </p>
                      </div>
                    </div>

                    {project.impact && (
                      <div className="mt-4 flex items-start gap-2 rounded-xl border border-[#E5E5E5] bg-[#FFFFFF] px-3.5 py-2.5 text-xs font-medium text-[#111111] dark:border-[#262626] dark:bg-[#141414] dark:text-[#F5F5F5]">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#EA580C]" />
                        <span>{project.impact}</span>
                      </div>
                    )}

                    {/* Tech Stack Badges */}
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-[#E5E5E5] bg-[#FFFFFF] px-2.5 py-1 font-mono text-[11px] font-medium text-[#525252] dark:border-[#262626] dark:bg-[#141414] dark:text-[#D4D4D4]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action Links */}
                  <div className="mt-6 flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#111111] px-4 py-2.5 text-xs font-semibold text-[#FFFFFF] transition-colors duration-200 hover:bg-[#EA580C] dark:bg-[#F5F5F5] dark:text-[#000000] dark:hover:bg-[#EA580C] dark:hover:text-[#FFFFFF]"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5E5E5] bg-[#FFFFFF] px-4 py-2.5 text-xs font-semibold text-[#111111] transition-colors duration-200 hover:border-[#111111] dark:border-[#262626] dark:bg-[#141414] dark:text-[#F5F5F5] dark:hover:border-[#F5F5F5]"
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

      {/* Lightbox Preview Modal */}
      {previewProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Pratinjau ${previewProject.title}`}
          onClick={() => setPreviewProject(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#000000]/85 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-[#262626] bg-[#0D0D0D]"
          >
            <div className="flex items-center justify-between border-b border-[#262626] px-4 py-3">
              <span className="font-mono text-xs font-semibold text-[#F5F5F5]">
                {previewProject.title}
              </span>
              <button
                type="button"
                onClick={() => setPreviewProject(null)}
                aria-label="Tutup pratinjau"
                className="rounded-lg p-1.5 text-[#A3A3A3] transition-colors hover:bg-[#141414] hover:text-[#FFFFFF]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="relative aspect-[16/9] w-full bg-[#000000]">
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
