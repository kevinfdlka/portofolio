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
import { uploadImageAsset } from "@/lib/storage";

interface ProjectEditorProps {
  projects: ProjectItem[];
  onChange: (next: ProjectItem[]) => void;
}

function createEmptyProject(): ProjectItem {
  return {
    id: `proj-${Date.now()}`,
    title: "Proyek Baru",
    category: "Web App",
    year: String(new Date().getFullYear()),
    image: "/projects/erp-system.svg",
    gallery: [],
    problem:
      "Ringkas tantangan atau masalah utama yang diselesaikan di proyek ini.",
    solution:
      "Jelaskan solusi teknis & tampilan yang dibuat biar kerjaan makin ringan.",
    impact: "",
    techStack: ["Next.js", "TypeScript", "PostgreSQL"],
    liveUrl: "",
    repoUrl: "",
  };
}

export function ProjectEditor({ projects, onChange }: ProjectEditorProps) {
  const [selectedId, setSelectedId] = useState<string>(projects[0]?.id ?? "");
  const [uploadStatus, setUploadStatus] = useState<string>("");
  const [uploadError, setUploadError] = useState<string>("");
  const [isDragging, setIsDragging] = useState(false);
  const [galleryBusy, setGalleryBusy] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const galleryInputRef = useRef<HTMLInputElement | null>(null);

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
    setUploadStatus("Mengompresi & upload gambar...");
    try {
      const { url, sizeKb, storage } = await uploadImageAsset(
        file,
        "projects",
        1200,
        0.82
      );
      updateSelected({ image: url });
      setUploadStatus(
        storage === "vercel-blob"
          ? `Terunggah ke Vercel Blob (${sizeKb} KB) — klik Simpan biar langsung live!`
          : `Tersimpan lokal (${sizeKb} KB). Hubungkan Vercel Blob di dashboard Vercel agar tampil di semua browser.`
      );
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

  const handleUploadGallery = async (files: FileList) => {
    if (!selectedProject || files.length === 0) return;
    setGalleryBusy(true);
    setUploadError("");
    try {
      const uploadedUrls: string[] = [];
      for (const file of Array.from(files)) {
        const { url } = await uploadImageAsset(file, "projects", 1200, 0.82);
        uploadedUrls.push(url);
      }
      const existing = Array.isArray(selectedProject.gallery)
        ? selectedProject.gallery
        : [];
      updateSelected({ gallery: [...existing, ...uploadedUrls] });
      setUploadStatus(
        `${uploadedUrls.length} screenshot galeri ditambahkan — klik Simpan biar live!`
      );
    } catch (err) {
      setUploadError(
        err instanceof Error ? err.message : "Gagal mengunggah galeri."
      );
    } finally {
      setGalleryBusy(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-[#E5E5E5] bg-[#FAFAFA] px-3 py-2 text-sm text-[#111111] focus:border-[#EA580C] focus:outline-none dark:border-[#262626] dark:bg-[#141414] dark:text-[#F5F5F5] dark:focus:border-[#EA580C]";

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Left List */}
      <div className="space-y-3 lg:col-span-4">
        <div className="flex items-center justify-between">
          <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#111111] dark:text-[#F5F5F5]">
            Daftar Proyek ({projects.length})
          </h3>
          <button
            type="button"
            onClick={handleAddProject}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#EA580C] px-3 py-1.5 text-xs font-semibold text-[#FFFFFF] transition-colors hover:bg-[#C2410C]"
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
                className={`rounded-xl border p-3.5 transition-colors duration-200 ${
                  active
                    ? "border-[#EA580C] bg-[#FFFFFF] dark:border-[#EA580C] dark:bg-[#141414]"
                    : "border-[#E5E5E5] bg-[#FFFFFF] hover:border-[#111111] dark:border-[#262626] dark:bg-[#0D0D0D] dark:hover:border-[#525252]"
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
                  <p className="line-clamp-1 text-sm font-semibold text-[#111111] dark:text-[#F5F5F5]">
                    {project.title || "Tanpa Judul"}
                  </p>
                  <p className="mt-0.5 font-mono text-[11px] text-[#737373] dark:text-[#A3A3A3]">
                    {project.category} / {project.year}
                  </p>
                </button>

                <div className="mt-2.5 flex items-center justify-end gap-1 border-t border-[#E5E5E5] pt-2 dark:border-[#262626]">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => handleMove(idx, -1)}
                    aria-label="Naikkan urutan proyek"
                    className="rounded-md p-1 text-[#737373] hover:bg-[#F5F5F5] hover:text-[#111111] disabled:opacity-30 dark:text-[#A3A3A3] dark:hover:bg-[#141414] dark:hover:text-[#F5F5F5]"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === projects.length - 1}
                    onClick={() => handleMove(idx, 1)}
                    aria-label="Turunkan urutan proyek"
                    className="rounded-md p-1 text-[#737373] hover:bg-[#F5F5F5] hover:text-[#111111] disabled:opacity-30 dark:text-[#A3A3A3] dark:hover:bg-[#141414] dark:hover:text-[#F5F5F5]"
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteProject(project.id)}
                    aria-label="Hapus proyek"
                    className="rounded-md p-1 text-[#DC2626] hover:bg-[#DC2626]/10"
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
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#D4D4D4] bg-[#FFFFFF] p-12 text-center dark:border-[#262626] dark:bg-[#0D0D0D]">
            <ImagePlus className="h-8 w-8 text-[#737373]" />
            <p className="mt-3 text-sm font-medium text-[#525252] dark:text-[#A3A3A3]">
              Belum ada proyek dipilih
            </p>
            <button
              type="button"
              onClick={handleAddProject}
              className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#EA580C] px-4 py-2 text-xs font-semibold text-[#FFFFFF] hover:bg-[#C2410C]"
            >
              <Plus className="h-4 w-4" />
              <span>Buat Proyek Pertama</span>
            </button>
          </div>
        ) : (
          <div className="space-y-5 rounded-2xl border border-[#E5E5E5] bg-[#FFFFFF] p-6 transition-colors duration-300 dark:border-[#262626] dark:bg-[#0D0D0D]">
            {/* Image Upload Section */}
            <div>
              <label className="mb-2 block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#737373]">
                Gambar / Screenshot Proyek
              </label>

              <div className="grid gap-4 sm:grid-cols-12">
                <div className="relative aspect-[16/9] overflow-hidden rounded-xl border border-[#E5E5E5] bg-[#0D0D0D] sm:col-span-6 dark:border-[#262626]">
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
                        className="absolute top-2 right-2 rounded-lg bg-[#000000]/80 p-1.5 text-[#FFFFFF] hover:bg-[#DC2626]"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </>
                  ) : (
                    <div className="flex h-full items-center justify-center font-mono text-xs text-[#737373]">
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
                      ? "border-[#EA580C] bg-[#EA580C]/5"
                      : "border-[#D4D4D4] bg-[#FAFAFA] hover:border-[#EA580C] dark:border-[#262626] dark:bg-[#141414] dark:hover:border-[#EA580C]"
                  }`}
                >
                  <UploadCloud className="h-6 w-6 text-[#EA580C]" />
                  <p className="mt-2 text-xs font-semibold text-[#111111] dark:text-[#F5F5F5]">
                    Klik atau seret gambar ke sini
                  </p>
                  <p className="mt-1 font-mono text-[10px] text-[#737373]">
                    PNG, JPG, WebP, SVG (kompresi otomatis)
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
                <p className="mt-2 font-mono text-xs font-medium text-[#EA580C]">
                  {uploadStatus}
                </p>
              )}
              {uploadError && (
                <p className="mt-2 text-xs font-medium text-[#DC2626]">
                  {uploadError}
                </p>
              )}

              <div className="mt-3">
                <label className="mb-1 block font-mono text-[10px] text-[#737373]">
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
                  className="w-full rounded-xl border border-[#E5E5E5] bg-[#FAFAFA] px-3 py-2 font-mono text-xs text-[#111111] disabled:opacity-60 dark:border-[#262626] dark:bg-[#141414] dark:text-[#F5F5F5]"
                />
              </div>
            </div>

            {/* Project Fields */}
            <div className="grid gap-4 sm:grid-cols-12">
              <div className="sm:col-span-6">
                <label className="mb-1 block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#525252] dark:text-[#A3A3A3]">
                  Judul Proyek
                </label>
                <input
                  type="text"
                  value={selectedProject.title}
                  onChange={(e) => updateSelected({ title: e.target.value })}
                  className={inputClass}
                />
              </div>
              <div className="sm:col-span-4">
                <label className="mb-1 block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#525252] dark:text-[#A3A3A3]">
                  Kategori
                </label>
                <input
                  type="text"
                  value={selectedProject.category}
                  onChange={(e) => updateSelected({ category: e.target.value })}
                  className={inputClass}
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#525252] dark:text-[#A3A3A3]">
                  Tahun
                </label>
                <input
                  type="text"
                  value={selectedProject.year}
                  onChange={(e) => updateSelected({ year: e.target.value })}
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#525252] dark:text-[#A3A3A3]">
                Ringkasan Masalah
              </label>
              <textarea
                rows={3}
                value={selectedProject.problem}
                onChange={(e) => updateSelected({ problem: e.target.value })}
                className={inputClass}
              />
            </div>

            <div>
              <label className="mb-1 block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#525252] dark:text-[#A3A3A3]">
                Ringkasan Solusi
              </label>
              <textarea
                rows={3}
                value={selectedProject.solution}
                onChange={(e) => updateSelected({ solution: e.target.value })}
                className={inputClass}
              />
            </div>

            <div>
              <label className="mb-1 block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#525252] dark:text-[#A3A3A3]">
                Dampak / Hasil Terukur (Opsional)
              </label>
              <input
                type="text"
                value={selectedProject.impact ?? ""}
                onChange={(e) => updateSelected({ impact: e.target.value })}
                placeholder="Contoh: Memangkas waktu proses hingga 50%"
                className={inputClass}
              />
            </div>

            <div>
              <label className="mb-1 block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#525252] dark:text-[#A3A3A3]">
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
                className={inputClass}
              />
            </div>

            {/* Extra Screenshots Gallery */}
            <div className="rounded-xl border border-[#E5E5E5] bg-[#FAFAFA] p-4 dark:border-[#262626] dark:bg-[#141414]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#111111] dark:text-[#F5F5F5]">
                    Galeri Screenshot Tambahan (Opsional)
                  </p>
                  <p className="text-[11px] text-[#737373]">
                    Cocok buat proyek internal/private biar pengunjung bisa liat beberapa tampilan tanpa buka aplikasi aslinya.
                  </p>
                </div>
                <button
                  type="button"
                  disabled={galleryBusy}
                  onClick={() => galleryInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E5E5] bg-[#FFFFFF] px-3 py-1.5 font-mono text-[11px] font-semibold text-[#111111] hover:border-[#EA580C] hover:text-[#EA580C] disabled:opacity-50 dark:border-[#262626] dark:bg-[#0D0D0D] dark:text-[#F5F5F5]"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>{galleryBusy ? "Mengunggah..." : "Tambah Screenshot"}</span>
                </button>
                <input
                  ref={galleryInputRef}
                  type="file"
                  accept="image/*"
                  multiple
                  className="hidden"
                  onChange={(e) => {
                    if (e.target.files) void handleUploadGallery(e.target.files);
                    e.target.value = "";
                  }}
                />
              </div>

              {selectedProject.gallery && selectedProject.gallery.length > 0 && (
                <div className="mt-3 grid grid-cols-3 gap-2.5 sm:grid-cols-4">
                  {selectedProject.gallery.map((imgUrl, idx) => (
                    <div
                      key={`${imgUrl.slice(0, 24)}-${idx}`}
                      className="relative aspect-[16/10] overflow-hidden rounded-lg border border-[#E5E5E5] bg-[#0D0D0D] dark:border-[#262626]"
                    >
                      <Image
                        src={imgUrl}
                        alt={`Screenshot ${idx + 1}`}
                        fill
                        unoptimized={
                          imgUrl.startsWith("data:") ||
                          imgUrl.startsWith("http")
                        }
                        className="object-cover"
                      />
                      <button
                        type="button"
                        aria-label="Hapus screenshot"
                        onClick={() =>
                          updateSelected({
                            gallery: (selectedProject.gallery ?? []).filter(
                              (_, i) => i !== idx
                            ),
                          })
                        }
                        className="absolute top-1 right-1 rounded-md bg-[#000000]/80 p-1 text-[#FFFFFF] hover:bg-[#DC2626]"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#525252] dark:text-[#A3A3A3]">
                  URL Live Demo (Opsional)
                </label>
                <input
                  type="url"
                  value={selectedProject.liveUrl}
                  onChange={(e) => updateSelected({ liveUrl: e.target.value })}
                  placeholder="Kosongkan jika proyek internal / private"
                  className={inputClass}
                />
                <p className="mt-1 font-mono text-[10px] text-[#737373]">
                  Kalau kosong, tombol otomatis jadi &quot;Minta Demo via WA&quot; + label Internal.
                </p>
              </div>
              <div>
                <label className="mb-1 block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#525252] dark:text-[#A3A3A3]">
                  URL Source Code (Opsional)
                </label>
                <input
                  type="url"
                  value={selectedProject.repoUrl}
                  onChange={(e) => updateSelected({ repoUrl: e.target.value })}
                  placeholder="Kosongkan jika repository private"
                  className={inputClass}
                />
                <p className="mt-1 font-mono text-[10px] text-[#737373]">
                  Tombol &quot;Intip Kode&quot; hanya tampil kalau URL diisi.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
