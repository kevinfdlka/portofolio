"use client";

import { useRef, useState, type DragEvent } from "react";
import Image from "next/image";
import {
  ArrowDown,
  ArrowUp,
  ImagePlus,
  Plus,
  Trash2,
  UploadCloud,
  X,
} from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";
import { compressImageFile } from "@/lib/storage";

interface ProjectEditorProps {
  projects: ProjectItem[];
  onChange: (next: ProjectItem[]) => void;
}

function createEmptyProject(): ProjectItem {
  return {
    id: `proj-${Date.now()}`,
    title: "Proyek Baru",
    category: "Web Application",
    year: String(new Date().getFullYear()),
    image: "/projects/erp-system.svg",
    problem: "Ringkas permasalahan bisnis utama yang melatarbelakangi proyek ini.",
    solution: "Jelaskan solusi teknis dan arsitektur yang diterapkan untuk menyelesaikannya.",
    impact: "",
    techStack: ["Next.js", "TypeScript", "PostgreSQL"],
    liveUrl: "https://example.com",
    repoUrl: "https://github.com/username/repo",
  };
}

export function ProjectEditor({ projects, onChange }: ProjectEditorProps) {
  const [selectedId, setSelectedId] = useState<string>(projects[0]?.id ?? "");
  const [uploadStatus, setUploadStatus] = useState<string>("");
  const [uploadError, setUploadError] = useState<string>("");
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const selectedProject =
    projects.find((p) => p.id === selectedId) ?? projects[0] ?? null;

  const updateSelected = (patch: Partial<ProjectItem>) => {
    if (!selectedProject) return;
    onChange(
      projects.map((p) => (p.id === selectedProject.id ? { ...p, ...patch } : p))
    );
  };

  const handleAddProject = () => {
    const created = createEmptyProject();
    onChange([created, ...projects]);
    setSelectedId(created.id);
    setUploadStatus("");
    setUploadError("");
  };

  const handleDeleteProject = (id: string) => {
    const remaining = projects.filter((p) => p.id !== id);
    onChange(remaining);
    if (selectedProject?.id === id) {
      setSelectedId(remaining[0]?.id ?? "");
    }
  };

  const handleMove = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= projects.length) return;
    const copy = [...projects];
    const [item] = copy.splice(index, 1);
    copy.splice(target, 0, item);
    onChange(copy);
  };

  const processFile = async (file: File) => {
    setUploadError("");
    setUploadStatus("Mengompresi gambar...");
    try {
      const { dataUrl, sizeKb } = await compressImageFile(file, 1200, 0.82);
      updateSelected({ image: dataUrl });
      setUploadStatus(`Gambar siap (${sizeKb} KB, teroptimasi otomatis).`);
    } catch (err) {
      setUploadStatus("");
      setUploadError(
        err instanceof Error ? err.message : "Gagal memproses gambar."
      );
    }
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) void processFile(file);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Left List */}
      <div className="space-y-3 lg:col-span-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
            Daftar Proyek ({projects.length})
          </h3>
          <button
            type="button"
            onClick={handleAddProject}
            className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-indigo-700"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Tambah</span>
          </button>
        </div>

        <div className="space-y-2">
          {projects.map((project, idx) => {
            const active = selectedProject?.id === project.id;
            return (
              <div
                key={project.id}
                className={`rounded-xl border p-3 transition-colors ${
                  active
                    ? "border-indigo-500 bg-indigo-50/70 dark:border-indigo-500/70 dark:bg-indigo-950/30"
                    : "border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-slate-700"
                }`}
              >
                <button
                  type="button"
                  onClick={() => {
                    setSelectedId(project.id);
                    setUploadStatus("");
                    setUploadError("");
                  }}
                  className="w-full text-left"
                >
                  <p className="line-clamp-1 text-sm font-semibold text-slate-900 dark:text-white">
                    {project.title || "Tanpa Judul"}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    {project.category} • {project.year}
                  </p>
                </button>

                <div className="mt-2.5 flex items-center justify-end gap-1 border-t border-slate-200/70 pt-2 dark:border-slate-800/70">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => handleMove(idx, -1)}
                    aria-label="Naikkan urutan proyek"
                    className="rounded-md p-1 text-slate-500 hover:bg-slate-200/70 hover:text-slate-800 disabled:opacity-30 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === projects.length - 1}
                    onClick={() => handleMove(idx, 1)}
                    aria-label="Turunkan urutan proyek"
                    className="rounded-md p-1 text-slate-500 hover:bg-slate-200/70 hover:text-slate-800 disabled:opacity-30 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteProject(project.id)}
                    aria-label="Hapus proyek"
                    className="rounded-md p-1 text-rose-500 hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-950/40"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Right Editor */}
      <div className="lg:col-span-8">
        {!selectedProject ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center dark:border-slate-700 dark:bg-slate-900/40">
            <ImagePlus className="h-8 w-8 text-slate-400" />
            <p className="mt-3 text-sm font-medium text-slate-700 dark:text-slate-300">
              Belum ada proyek dipilih
            </p>
            <button
              type="button"
              onClick={handleAddProject}
              className="mt-4 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700"
            >
              <Plus className="h-4 w-4" />
              <span>Buat Proyek Pertama</span>
            </button>
          </div>
        ) : (
          <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/60">
            {/* Image Upload Section */}
            <div>
              <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Gambar / Screenshot Proyek
              </label>

              <div className="grid gap-4 sm:grid-cols-12">
                {/* Preview */}
                <div className="relative aspect-[16/9] overflow-hidden rounded-xl border border-slate-200 bg-slate-900 sm:col-span-6 dark:border-slate-700">
                  {selectedProject.image ? (
                    <>
                      <Image
                        src={selectedProject.image}
                        alt={selectedProject.title}
                        fill
                        unoptimized={
                          selectedProject.image.startsWith("data:") ||
                          selectedProject.image.startsWith("http")
                        }
                        className="object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => updateSelected({ image: "" })}
                        aria-label="Hapus gambar proyek"
                        className="absolute top-2 right-2 rounded-lg bg-slate-950/75 p-1.5 text-white hover:bg-rose-600"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </>
                  ) : (
                    <div className="flex h-full items-center justify-center text-xs text-slate-400">
                      Tidak ada gambar
                    </div>
                  )}
                </div>

                {/* Drag & Drop Uploader */}
                <div
                  onDragOver={(e) => {
                    e.preventDefault();
                    setIsDragging(true);
                  }}
                  onDragLeave={() => setIsDragging(false)}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                  className={`flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed p-4 text-center transition-colors sm:col-span-6 ${
                    isDragging
                      ? "border-indigo-500 bg-indigo-50 dark:bg-indigo-950/30"
                      : "border-slate-300 bg-slate-50 hover:border-indigo-400 dark:border-slate-700 dark:bg-slate-950/50 dark:hover:border-indigo-500/60"
                  }`}
                >
                  <UploadCloud className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />
                  <p className="mt-2 text-xs font-semibold text-slate-800 dark:text-slate-200">
                    Klik atau seret gambar ke sini
                  </p>
                  <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                    PNG, JPG, WebP, atau SVG (otomatis dikompresi ringan)
                  </p>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) void processFile(file);
                      e.target.value = "";
                    }}
                  />
                </div>
              </div>

              {uploadStatus && (
                <p className="mt-2 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                  {uploadStatus}
                </p>
              )}
              {uploadError && (
                <p className="mt-2 text-xs font-medium text-rose-500">
                  {uploadError}
                </p>
              )}

              <div className="mt-3">
                <label className="mb-1 block text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  Atau masukkan path lokal / URL gambar secara manual:
                </label>
                <input
                  type="text"
                  value={
                    selectedProject.image.startsWith("data:")
                      ? "(Gambar hasil upload tersimpan — klik X di preview untuk mengganti dengan URL)"
                      : selectedProject.image
                  }
                  disabled={selectedProject.image.startsWith("data:")}
                  onChange={(e) => updateSelected({ image: e.target.value })}
                  placeholder="/projects/erp-system.svg atau https://..."
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 disabled:opacity-60 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
              </div>
            </div>

            {/* Project Fields */}
            <div className="grid gap-4 sm:grid-cols-12">
              <div className="sm:col-span-6">
                <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Judul Proyek
                </label>
                <input
                  type="text"
                  value={selectedProject.title}
                  onChange={(e) => updateSelected({ title: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
              </div>
              <div className="sm:col-span-4">
                <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Kategori
                </label>
                <input
                  type="text"
                  value={selectedProject.category}
                  onChange={(e) => updateSelected({ category: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Tahun
                </label>
                <input
                  type="text"
                  value={selectedProject.year}
                  onChange={(e) => updateSelected({ year: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                Ringkasan Masalah
              </label>
              <textarea
                rows={3}
                value={selectedProject.problem}
                onChange={(e) => updateSelected({ problem: e.target.value })}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                Ringkasan Solusi
              </label>
              <textarea
                rows={3}
                value={selectedProject.solution}
                onChange={(e) => updateSelected({ solution: e.target.value })}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                Dampak / Hasil Terukur (Opsional)
              </label>
              <input
                type="text"
                value={selectedProject.impact ?? ""}
                onChange={(e) => updateSelected({ impact: e.target.value })}
                placeholder="Contoh: Memangkas waktu proses hingga 50%"
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                Tech Stack (pisahkan dengan koma)
              </label>
              <input
                type="text"
                value={selectedProject.techStack.join(", ")}
                onChange={(e) =>
                  updateSelected({
                    techStack: e.target.value
                      .split(",")
                      .map((s) => s.trim())
                      .filter(Boolean),
                  })
                }
                placeholder="Next.js, TypeScript, PostgreSQL, Docker"
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  URL Live Demo
                </label>
                <input
                  type="url"
                  value={selectedProject.liveUrl}
                  onChange={(e) => updateSelected({ liveUrl: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  URL Source Code
                </label>
                <input
                  type="url"
                  value={selectedProject.repoUrl}
                  onChange={(e) => updateSelected({ repoUrl: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
