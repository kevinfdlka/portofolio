"use client";

import { useRef, useState, type DragEvent } from "react";
import Image from "next/image";
import { Plus, Trash2, UploadCloud, X } from "lucide-react";
import type { BiodataInfo, EducationItem } from "@/data/portfolio";
import { uploadImageAsset } from "@/lib/storage";

interface BiodataEditorProps {
  biodata: BiodataInfo;
  onChange: (next: BiodataInfo) => void;
}

export function BiodataEditor({ biodata, onChange }: BiodataEditorProps) {
  const [uploadStatus, setUploadStatus] = useState("");
  const [uploadError, setUploadError] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const inputClass =
    "w-full rounded-xl border border-[#E5E5E5] bg-[#FAFAFA] px-3 py-2 text-sm text-[#111111] focus:border-[#EA580C] focus:outline-none dark:border-[#262626] dark:bg-[#141414] dark:text-[#F5F5F5] dark:focus:border-[#EA580C]";

  const processPhoto = async (file: File) => {
    setUploadError("");
    setUploadStatus("Mengompresi & upload foto profil...");
    try {
      const { url, sizeKb, storage } = await uploadImageAsset(
        file,
        "profile",
        800,
        0.85
      );
      onChange({ ...biodata, photo: url });
      setUploadStatus(
        storage === "vercel-blob"
          ? `Foto terunggah ke Vercel Blob (${sizeKb} KB) — klik Simpan biar langsung live!`
          : `Foto tersimpan lokal (${sizeKb} KB). Hubungkan Vercel Blob di dashboard Vercel agar tampil di semua browser.`
      );
    } catch (err) {
      setUploadStatus("");
      setUploadError(
        err instanceof Error ? err.message : "Gagal memproses foto."
      );
    }
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) void processPhoto(file);
  };

  return (
    <div className="space-y-6">
      {/* Photo + Summary Card */}
      <div className="grid gap-6 rounded-2xl border border-[#E5E5E5] bg-[#FFFFFF] p-6 lg:grid-cols-12 dark:border-[#262626] dark:bg-[#0D0D0D]">
        {/* Portrait Photo Upload */}
        <div className="space-y-3 lg:col-span-4">
          <label className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#525252] dark:text-[#A3A3A3]">
            Foto Profil Pribadi
          </label>

          <div className="relative aspect-[4/5] w-full max-w-[240px] overflow-hidden rounded-2xl border border-[#E5E5E5] bg-[#141414] dark:border-[#262626]">
            {biodata.photo ? (
              <>
                <Image
                  src={biodata.photo}
                  alt="Preview foto profil"
                  fill
                  unoptimized={
                    biodata.photo.startsWith("data:") ||
                    biodata.photo.startsWith("http")
                  }
                  className="object-cover"
                />
                <button
                  type="button"
                  onClick={() => onChange({ ...biodata, photo: "" })}
                  aria-label="Hapus foto profil"
                  className="absolute top-2 right-2 rounded-lg bg-[#000000]/80 p-1.5 text-[#FFFFFF] hover:bg-[#DC2626]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </>
            ) : (
              <div className="flex h-full items-center justify-center font-mono text-xs text-[#737373]">
                Belum ada foto
              </div>
            )}
          </div>

          <div
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`flex max-w-[240px] cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed p-4 text-center transition-colors ${
              isDragging
                ? "border-[#EA580C] bg-[#EA580C]/5"
                : "border-[#D4D4D4] bg-[#FAFAFA] hover:border-[#EA580C] dark:border-[#262626] dark:bg-[#141414] dark:hover:border-[#EA580C]"
            }`}
          >
            <UploadCloud className="h-5 w-5 text-[#EA580C]" />
            <p className="mt-1.5 text-xs font-semibold text-[#111111] dark:text-[#F5F5F5]">
              Upload Foto Diri
            </p>
            <p className="mt-0.5 font-mono text-[10px] text-[#737373]">
              PNG / JPG / WebP (potret 4:5)
            </p>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) void processPhoto(file);
                e.target.value = "";
              }}
            />
          </div>

          {uploadStatus && (
            <p className="font-mono text-xs font-medium text-[#EA580C]">
              {uploadStatus}
            </p>
          )}
          {uploadError && (
            <p className="text-xs font-medium text-[#DC2626]">{uploadError}</p>
          )}
        </div>

        {/* Summary, Open Roles & Details Table */}
        <div className="space-y-5 lg:col-span-8">
          <div>
            <label className="mb-1 block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#525252] dark:text-[#A3A3A3]">
              Ringkasan Ketersediaan & Profil
            </label>
            <textarea
              rows={3}
              value={biodata.summary}
              onChange={(e) =>
                onChange({ ...biodata, summary: e.target.value })
              }
              className={inputClass}
            />
          </div>

          <div>
            <label className="mb-1 block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#525252] dark:text-[#A3A3A3]">
              Posisi yang Diminati (pisahkan dengan koma)
            </label>
            <input
              type="text"
              value={biodata.openToRoles.join(", ")}
              onChange={(e) =>
                onChange({
                  ...biodata,
                  openToRoles: e.target.value
                    .split(",")
                    .map((s) => s.trim())
                    .filter(Boolean),
                })
              }
              placeholder="IT Support, Web Developer, Manajemen Sistem, UI / Web Design"
              className={inputClass}
            />
          </div>

          {/* Data Diri Key-Value List */}
          <div>
            <div className="mb-2 flex items-center justify-between">
              <label className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#525252] dark:text-[#A3A3A3]">
                Baris Data Diri
              </label>
              <button
                type="button"
                onClick={() =>
                  onChange({
                    ...biodata,
                    details: [
                      ...biodata.details,
                      { label: "Info Baru", value: "Isi nilai di sini" },
                    ],
                  })
                }
                className="inline-flex items-center gap-1 rounded-lg bg-[#EA580C] px-2.5 py-1 text-[11px] font-semibold text-[#FFFFFF] hover:bg-[#C2410C]"
              >
                <Plus className="h-3 w-3" />
                <span>Tambah Baris</span>
              </button>
            </div>

            <div className="space-y-2">
              {biodata.details.map((row, idx) => (
                <div key={`${row.label}-${idx}`} className="flex gap-2">
                  <input
                    type="text"
                    value={row.label}
                    placeholder="Label (mis. Domisili)"
                    onChange={(e) => {
                      const details = [...biodata.details];
                      details[idx] = { ...details[idx], label: e.target.value };
                      onChange({ ...biodata, details });
                    }}
                    className="w-1/3 rounded-xl border border-[#E5E5E5] bg-[#FAFAFA] px-3 py-2 font-mono text-xs text-[#111111] focus:border-[#EA580C] focus:outline-none dark:border-[#262626] dark:bg-[#141414] dark:text-[#F5F5F5]"
                  />
                  <input
                    type="text"
                    value={row.value}
                    placeholder="Nilai"
                    onChange={(e) => {
                      const details = [...biodata.details];
                      details[idx] = { ...details[idx], value: e.target.value };
                      onChange({ ...biodata, details });
                    }}
                    className="flex-1 rounded-xl border border-[#E5E5E5] bg-[#FAFAFA] px-3 py-2 text-sm text-[#111111] focus:border-[#EA580C] focus:outline-none dark:border-[#262626] dark:bg-[#141414] dark:text-[#F5F5F5]"
                  />
                  <button
                    type="button"
                    aria-label="Hapus baris"
                    onClick={() =>
                      onChange({
                        ...biodata,
                        details: biodata.details.filter((_, i) => i !== idx),
                      })
                    }
                    className="rounded-xl border border-[#E5E5E5] px-2.5 text-[#DC2626] hover:bg-[#DC2626]/10 dark:border-[#262626]"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Education History Editor */}
      <div className="space-y-4 rounded-2xl border border-[#E5E5E5] bg-[#FFFFFF] p-6 dark:border-[#262626] dark:bg-[#0D0D0D]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-bold text-[#111111] dark:text-[#F5F5F5]">
              Riwayat Pendidikan
            </h3>
            <p className="text-xs text-[#737373]">
              Tampil pada kartu Riwayat Pendidikan di bagian paling bawah halaman.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              const newEdu: EducationItem = {
                id: `edu-${Date.now()}`,
                institution: "Nama Kampus / Sekolah",
                degree: "Jurusan / Gelar",
                period: "2020 — 2024",
                note: "Ringkasan fokus belajar atau pencapaian.",
              };
              onChange({
                ...biodata,
                education: [newEdu, ...biodata.education],
              });
            }}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#EA580C] px-3.5 py-2 text-xs font-semibold text-[#FFFFFF] hover:bg-[#C2410C]"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Tambah Pendidikan</span>
          </button>
        </div>

        <div className="space-y-3">
          {biodata.education.map((edu, idx) => (
            <div
              key={edu.id}
              className="space-y-3 rounded-xl border border-[#E5E5E5] bg-[#FAFAFA] p-4 dark:border-[#262626] dark:bg-[#141414]"
            >
              <div className="grid gap-3 sm:grid-cols-12">
                <input
                  type="text"
                  value={edu.institution}
                  placeholder="Nama Institusi"
                  onChange={(e) => {
                    const education = [...biodata.education];
                    education[idx] = {
                      ...education[idx],
                      institution: e.target.value,
                    };
                    onChange({ ...biodata, education });
                  }}
                  className="rounded-xl border border-[#E5E5E5] bg-[#FFFFFF] px-3 py-2 text-sm text-[#111111] sm:col-span-5 dark:border-[#262626] dark:bg-[#0D0D0D] dark:text-[#F5F5F5]"
                />
                <input
                  type="text"
                  value={edu.degree}
                  placeholder="Jurusan / Program"
                  onChange={(e) => {
                    const education = [...biodata.education];
                    education[idx] = {
                      ...education[idx],
                      degree: e.target.value,
                    };
                    onChange({ ...biodata, education });
                  }}
                  className="rounded-xl border border-[#E5E5E5] bg-[#FFFFFF] px-3 py-2 text-sm text-[#111111] sm:col-span-4 dark:border-[#262626] dark:bg-[#0D0D0D] dark:text-[#F5F5F5]"
                />
                <div className="flex gap-2 sm:col-span-3">
                  <input
                    type="text"
                    value={edu.period}
                    placeholder="2020 — 2024"
                    onChange={(e) => {
                      const education = [...biodata.education];
                      education[idx] = {
                        ...education[idx],
                        period: e.target.value,
                      };
                      onChange({ ...biodata, education });
                    }}
                    className="w-full rounded-xl border border-[#E5E5E5] bg-[#FFFFFF] px-3 py-2 font-mono text-xs text-[#111111] dark:border-[#262626] dark:bg-[#0D0D0D] dark:text-[#F5F5F5]"
                  />
                  <button
                    type="button"
                    aria-label="Hapus riwayat pendidikan"
                    onClick={() =>
                      onChange({
                        ...biodata,
                        education: biodata.education.filter(
                          (item) => item.id !== edu.id
                        ),
                      })
                    }
                    className="rounded-xl border border-[#E5E5E5] px-2.5 text-[#DC2626] hover:bg-[#DC2626]/10 dark:border-[#262626]"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <input
                type="text"
                value={edu.note ?? ""}
                placeholder="Catatan singkat (opsional)"
                onChange={(e) => {
                  const education = [...biodata.education];
                  education[idx] = { ...education[idx], note: e.target.value };
                  onChange({ ...biodata, education });
                }}
                className="w-full rounded-xl border border-[#E5E5E5] bg-[#FFFFFF] px-3 py-2 text-xs text-[#111111] dark:border-[#262626] dark:bg-[#0D0D0D] dark:text-[#F5F5F5]"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
