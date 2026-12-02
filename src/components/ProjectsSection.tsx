"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Code2,
  Eye,
  Lock,
  X,
} from "lucide-react";
import { usePortfolio } from "@/context/PortfolioContext";
import type { ProjectItem } from "@/data/portfolio";
import { AnimatedAvatar } from "@/components/AnimatedAvatar";
import { WhatsAppIcon } from "@/components/BrandIcons";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

function getProjectImages(project: ProjectItem): string[] {
  const list: string[] = [];
  if (project.image) list.push(project.image);
  if (Array.isArray(project.gallery)) {
    for (const img of project.gallery) {
      if (img && !list.includes(img)) list.push(img);
    }
  }
  return list;
}

export function ProjectsSection() {
  const { data } = usePortfolio();
  const [selectedCategory, setSelectedCategory] = useState<string>("Semua");
  const [previewProject, setPreviewProject] = useState<ProjectItem | null>(null);
  const [activeSlide, setActiveSlide] = useState<number>(0);

  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(
        data.projects
          .map((p) => p.category.trim())
          .filter(Boolean)
      )
    );
    return ["Semua", ...unique];
  }, [data.projects]);

  const activeCategory = categories.includes(selectedCategory)
    ? selectedCategory
    : "Semua";

  const filteredProjects = useMemo(() => {
    if (activeCategory === "Semua") return data.projects;
    return data.projects.filter(
      (p) => p.category.trim() === activeCategory
    );
  }, [activeCategory, data.projects]);

  const openPreview = (project: ProjectItem) => {
    setPreviewProject(project);
    setActiveSlide(0);
  };

  const modalImages = previewProject ? getProjectImages(previewProject) : [];
  const currentModalImage = modalImages[activeSlide] ?? modalImages[0] ?? "";

  return (
    <section
      id="projects"
      className="scroll-mt-20 border-y border-[#E5E5E5] bg-[#FFFFFF] py-20 transition-colors duration-300 sm:py-24 dark:border-[#262626] dark:bg-[#000000]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header + Animated Avatar */}
        <div className="mb-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#EA580C]">
              03 / Karya Pilihan
            </p>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#111111] sm:text-3xl dark:text-[#F5F5F5]">
              Proyek yang Pernah Digarap
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#525252] sm:text-base dark:text-[#A3A3A3]">
              Beberapa contoh web app, manajemen sistem, desain UI, sampai helpdesk IT Support. Proyek internal ditampilkan via preview aman tanpa membocorkan sistem asli.
            </p>
          </div>

          <AnimatedAvatar variant="projects" size="sm" showCaption />
        </div>

        {/* Category Filter Pills */}
        <div
          role="tablist"
          aria-label="Filter kategori proyek"
          className="mb-10 flex flex-wrap items-center gap-2"
        >
          {categories.map((cat) => {
            const isSelected = activeCategory === cat;
            const count =
              cat === "Semua"
                ? data.projects.length
                : data.projects.filter((p) => p.category.trim() === cat).length;

            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedCategory(cat)}
                className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 font-mono text-xs font-medium transition-colors duration-200 ${
                  isSelected
                    ? "bg-[#111111] text-[#FFFFFF] dark:bg-[#F5F5F5] dark:text-[#000000]"
                    : "border border-[#E5E5E5] bg-[#FAFAFA] text-[#525252] hover:border-[#111111] hover:text-[#111111] dark:border-[#262626] dark:bg-[#0D0D0D] dark:text-[#A3A3A3] dark:hover:border-[#F5F5F5] dark:hover:text-[#F5F5F5]"
                }`}
              >
                <span>{cat}</span>
                <span
                  className={`rounded px-1.5 py-0.5 text-[10px] ${
                    isSelected
                      ? "bg-[#EA580C] text-[#FFFFFF]"
                      : "bg-[#E5E5E5] text-[#525252] dark:bg-[#1A1A1A] dark:text-[#A3A3A3]"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Editorial Case Study List */}
        <div className="space-y-8">
          {filteredProjects.map((project, idx) => {
            const images = getProjectImages(project);
            const hasPublicLive = Boolean(project.liveUrl?.trim());
            const hasPublicRepo = Boolean(project.repoUrl?.trim());
            const isDataOrExternal =
              project.image.startsWith("data:") ||
              project.image.startsWith("http://") ||
              project.image.startsWith("https://");

            const waDemoHref = buildWhatsAppUrl(
              data.profile.whatsappNumber,
              `Halo ${data.profile.fullName}! Boleh liat demo atau cerita lebih lanjut soal proyek "${project.title}"?`
            );

            return (
              <article
                key={project.id}
                className="group grid overflow-hidden rounded-2xl border border-[#E5E5E5] bg-[#FAFAFA] transition-colors duration-300 hover:border-[#111111] lg:grid-cols-12 dark:border-[#262626] dark:bg-[#0D0D0D] dark:hover:border-[#525252]"
              >
                {/* Visual Preview Column */}
                <div
                  onClick={() => openPreview(project)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      openPreview(project);
                    }
                  }}
                  aria-label={`Buka detail dan preview ${project.title}`}
                  className="relative aspect-[16/10] w-full cursor-pointer overflow-hidden border-b border-[#E5E5E5] bg-[#0D0D0D] lg:col-span-5 lg:aspect-auto lg:min-h-[320px] lg:border-r lg:border-b-0 dark:border-[#262626]"
                >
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

                  <div className="absolute top-3.5 left-3.5 flex flex-wrap items-center gap-2">
                    <span className="rounded-md border border-[#262626] bg-[#000000]/85 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#F5F5F5] backdrop-blur-sm">
                      CASE 0{idx + 1}
                    </span>
                    <span className="rounded-md bg-[#EA580C] px-2.5 py-1 font-mono text-[10px] font-semibold text-[#FFFFFF]">
                      {project.year}
                    </span>
                    {!hasPublicLive && (
                      <span className="inline-flex items-center gap-1 rounded-md border border-[#262626] bg-[#000000]/85 px-2 py-1 font-mono text-[10px] font-medium text-[#D4D4D4] backdrop-blur-sm">
                        <Lock className="h-2.5 w-2.5 text-[#EA580C]" />
                        <span>Internal</span>
                      </span>
                    )}
                  </div>

                  <div className="absolute right-3.5 bottom-3.5 inline-flex items-center gap-1.5 rounded-lg border border-[#262626] bg-[#000000]/80 px-2.5 py-1.5 font-mono text-[10px] font-medium text-[#F5F5F5] backdrop-blur-sm transition-colors group-hover:border-[#EA580C] group-hover:text-[#EA580C]">
                    <Eye className="h-3 w-3" />
                    <span>
                      {images.length > 1
                        ? `Preview (${images.length} foto)`
                        : "Liat Preview"}
                    </span>
                  </div>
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
                          Tantangan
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

                  {/* Smart Action Buttons (Aman untuk proyek internal / private!) */}
                  <div className="mt-6 flex flex-wrap items-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => openPreview(project)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#111111] px-4 py-2.5 text-xs font-semibold text-[#FFFFFF] transition-colors duration-200 hover:bg-[#EA580C] dark:bg-[#F5F5F5] dark:text-[#000000] dark:hover:bg-[#EA580C] dark:hover:text-[#FFFFFF]"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      <span>Liat Detail & Preview</span>
                    </button>

                    {hasPublicLive ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5E5E5] bg-[#FFFFFF] px-4 py-2.5 text-xs font-semibold text-[#111111] transition-colors duration-200 hover:border-[#EA580C] hover:text-[#EA580C] dark:border-[#262626] dark:bg-[#141414] dark:text-[#F5F5F5] dark:hover:border-[#EA580C] dark:hover:text-[#F97316]"
                      >
                        <span>Liat Demo</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      data.profile.whatsappNumber && (
                        <a
                          href={waDemoHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5E5E5] bg-[#FFFFFF] px-4 py-2.5 text-xs font-semibold text-[#111111] transition-colors duration-200 hover:border-[#EA580C] hover:text-[#EA580C] dark:border-[#262626] dark:bg-[#141414] dark:text-[#F5F5F5] dark:hover:border-[#EA580C] dark:hover:text-[#F97316]"
                        >
                          <WhatsAppIcon className="h-3.5 w-3.5 text-[#EA580C]" />
                          <span>Minta Demo via WA</span>
                        </a>
                      )
                    )}

                    {hasPublicRepo && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5E5E5] bg-[#FFFFFF] px-4 py-2.5 text-xs font-semibold text-[#111111] transition-colors duration-200 hover:border-[#111111] dark:border-[#262626] dark:bg-[#141414] dark:text-[#F5F5F5] dark:hover:border-[#F5F5F5]"
                      >
                        <Code2 className="h-3.5 w-3.5" />
                        <span>Intip Kode</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Case Study & Screenshot Gallery Modal */}
      {previewProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Detail ${previewProject.title}`}
          onClick={() => setPreviewProject(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#000000]/85 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#262626] bg-[#FFFFFF] dark:bg-[#0D0D0D]"
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between gap-3 border-b border-[#E5E5E5] px-5 py-3.5 dark:border-[#262626]">
              <div>
                <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[#EA580C]">
                  {previewProject.category} · {previewProject.year}
                  {!previewProject.liveUrl?.trim() && " · Sistem Internal / Private"}
                </p>
                <h3 className="text-sm font-bold text-[#111111] sm:text-base dark:text-[#F5F5F5]">
                  {previewProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setPreviewProject(null)}
                aria-label="Tutup preview"
                className="rounded-lg p-1.5 text-[#737373] transition-colors hover:bg-[#F5F5F5] hover:text-[#111111] dark:hover:bg-[#141414] dark:hover:text-[#FFFFFF]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="overflow-y-auto">
              {/* Main Gallery Frame */}
              <div className="relative aspect-[16/9] w-full bg-[#000000]">
                {currentModalImage ? (
                  <Image
                    src={currentModalImage}
                    alt={previewProject.title}
                    fill
                    unoptimized={
                      currentModalImage.startsWith("data:") ||
                      currentModalImage.startsWith("http")
                    }
                    className="object-contain"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center font-mono text-xs text-[#737373]">
                    Belum ada screenshot
                  </div>
                )}

                {modalImages.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveSlide((prev) =>
                          prev === 0 ? modalImages.length - 1 : prev - 1
                        )
                      }
                      aria-label="Gambar sebelumnya"
                      className="absolute top-1/2 left-3 -translate-y-1/2 rounded-full border border-[#262626] bg-[#000000]/80 p-2 text-[#FFFFFF] hover:border-[#EA580C] hover:text-[#EA580C]"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveSlide((prev) =>
                          prev === modalImages.length - 1 ? 0 : prev + 1
                        )
                      }
                      aria-label="Gambar berikutnya"
                      className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full border border-[#262626] bg-[#000000]/80 p-2 text-[#FFFFFF] hover:border-[#EA580C] hover:text-[#EA580C]"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                    <span className="absolute right-3 bottom-3 rounded-md bg-[#000000]/80 px-2.5 py-1 font-mono text-[10px] text-[#F5F5F5]">
                      {activeSlide + 1} / {modalImages.length}
                    </span>
                  </>
                )}
              </div>

              {/* Thumbnail Strip if multiple screenshots */}
              {modalImages.length > 1 && (
                <div className="flex gap-2 overflow-x-auto border-b border-[#E5E5E5] bg-[#FAFAFA] px-5 py-3 dark:border-[#262626] dark:bg-[#000000]">
                  {modalImages.map((img, i) => (
                    <button
                      key={`${img.slice(0, 32)}-${i}`}
                      type="button"
                      onClick={() => setActiveSlide(i)}
                      className={`relative h-12 w-20 shrink-0 overflow-hidden rounded-lg border-2 transition-colors ${
                        i === activeSlide
                          ? "border-[#EA580C]"
                          : "border-transparent opacity-60 hover:opacity-100"
                      }`}
                    >
                      <Image
                        src={img}
                        alt={`Slide ${i + 1}`}
                        fill
                        unoptimized={
                          img.startsWith("data:") || img.startsWith("http")
                        }
                        className="object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}

              {/* Case Study Details */}
              <div className="space-y-4 p-5 sm:p-6">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-xl border border-[#E5E5E5] bg-[#FAFAFA] p-4 dark:border-[#262626] dark:bg-[#141414]">
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[#737373]">
                      Tantangan
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#525252] dark:text-[#A3A3A3]">
                      {previewProject.problem}
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#E5E5E5] bg-[#FAFAFA] p-4 dark:border-[#262626] dark:bg-[#141414]">
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[#EA580C]">
                      Solusi
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#111111] dark:text-[#F5F5F5]">
                      {previewProject.solution}
                    </p>
                  </div>
                </div>

                {!previewProject.liveUrl?.trim() && (
                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E5E5E5] bg-[#FAFAFA] px-4 py-3 text-xs text-[#525252] dark:border-[#262626] dark:bg-[#141414] dark:text-[#A3A3A3]">
                    <span className="inline-flex items-center gap-2">
                      <Lock className="h-3.5 w-3.5 shrink-0 text-[#EA580C]" />
                      <span>
                        Aplikasi ini dipakai internal / private, jadi gak dibuka langsung ke publik. Mau liat demo privat atau bahas teknisnya?
                      </span>
                    </span>
                    {data.profile.whatsappNumber && (
                      <a
                        href={buildWhatsAppUrl(
                          data.profile.whatsappNumber,
                          `Halo ${data.profile.fullName}! Boleh minta demo privat atau ngobrol soal proyek "${previewProject.title}"?`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#EA580C] px-3 py-1.5 font-semibold text-[#FFFFFF] hover:bg-[#C2410C]"
                      >
                        <WhatsAppIcon className="h-3.5 w-3.5" />
                        <span>Chat WA</span>
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
