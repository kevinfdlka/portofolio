"use client";

import { useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Briefcase,
  Check,
  Code2,
  Download,
  FolderKanban,
  IdCard,
  Lock,
  LogOut,
  Plus,
  RotateCcw,
  Save,
  ShieldCheck,
  Trash2,
  Upload,
  User,
} from "lucide-react";
import { usePortfolio } from "@/context/PortfolioContext";
import type { PortfolioData, TimelineItem } from "@/data/portfolio";
import {
  generatePortfolioTsFile,
  triggerFileDownload,
} from "@/lib/storage";
import { ProjectEditor } from "@/components/admin/ProjectEditor";
import { BiodataEditor } from "@/components/admin/BiodataEditor";
import { ThemeToggle } from "@/components/ThemeToggle";

type AdminTab =
  | "projects"
  | "biodata"
  | "profile"
  | "skills"
  | "timeline"
  | "publish";

const SESSION_AUTH_KEY = "portfolio_admin_unlocked_v1";
const EXPECTED_PASSCODE =
  process.env.NEXT_PUBLIC_ADMIN_PASSCODE?.trim() || "kazekage01";

const authListeners = new Set<() => void>();
function subscribeAuth(listener: () => void) {
  authListeners.add(listener);
  return () => {
    authListeners.delete(listener);
  };
}
function getAuthClientSnapshot(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.sessionStorage.getItem(SESSION_AUTH_KEY) === "1";
  } catch {
    return false;
  }
}
function getAuthServerSnapshot(): boolean {
  return false;
}
function setSessionAuth(unlocked: boolean) {
  try {
    if (unlocked) {
      window.sessionStorage.setItem(SESSION_AUTH_KEY, "1");
    } else {
      window.sessionStorage.removeItem(SESSION_AUTH_KEY);
    }
  } catch {
    // ignore
  }
  authListeners.forEach((l) => l());
}

export function AdminDashboard() {
  const { data, isCustomized, updatePortfolio, resetPortfolio } = usePortfolio();

  const unlocked = useSyncExternalStore(
    subscribeAuth,
    getAuthClientSnapshot,
    getAuthServerSnapshot
  );
  const [passcodeInput, setPasscodeInput] = useState("");
  const [authError, setAuthError] = useState("");

  const [activeTab, setActiveTab] = useState<AdminTab>("projects");
  const [draft, setDraft] = useState<PortfolioData>(data);
  const [dirty, setDirty] = useState(false);
  const [saveToast, setSaveToast] = useState("");
  const [importError, setImportError] = useState("");
  const importInputRef = useRef<HTMLInputElement | null>(null);

  const activeDraft = dirty ? draft : data;

  const updateDraft = (updater: (prev: PortfolioData) => PortfolioData) => {
    setDraft((prev) => updater(dirty ? prev : data));
    setDirty(true);
    setSaveToast("");
  };

  const handleLogin = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (passcodeInput.trim() === EXPECTED_PASSCODE) {
      setAuthError("");
      setDraft(data);
      setSessionAuth(true);
    } else {
      setAuthError("Passcode tidak valid. Silakan coba lagi.");
    }
  };

  const handleLogout = () => {
    setPasscodeInput("");
    setSessionAuth(false);
  };

  const handleSave = async () => {
    await updatePortfolio(activeDraft);
    setDirty(false);
    setSaveToast("Perubahan tersimpan & langsung aktif di halaman utama!");
    window.setTimeout(() => setSaveToast(""), 3500);
  };

  const handleReset = async () => {
    const confirmed = window.confirm(
      "Reset seluruh data portofolio kembali ke bawaan src/data/portfolio.ts?"
    );
    if (!confirmed) return;
    await resetPortfolio();
    setDirty(false);
    setSaveToast("Data berhasil dikembalikan ke default.");
  };

  const handleExportTs = () => {
    const tsContent = generatePortfolioTsFile(activeDraft);
    triggerFileDownload("portfolio.ts", tsContent, "text/typescript;charset=utf-8");
  };

  const handleExportJson = () => {
    triggerFileDownload(
      "portfolio-backup.json",
      JSON.stringify(activeDraft, null, 2),
      "application/json;charset=utf-8"
    );
  };

  const handleImportJson = async (file: File) => {
    setImportError("");
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as PortfolioData;
      if (!parsed.profile || !Array.isArray(parsed.projects)) {
        throw new Error("Format JSON tidak sesuai skema PortfolioData.");
      }
      setDraft(parsed);
      setDirty(true);
      await updatePortfolio(parsed);
      setDirty(false);
      setSaveToast("Backup JSON berhasil diimpor dan diterapkan!");
    } catch (err) {
      setImportError(
        err instanceof Error ? err.message : "Gagal membaca file JSON."
      );
    }
  };

  const inputClass =
    "w-full rounded-xl border border-[#E5E5E5] bg-[#FAFAFA] px-3 py-2 text-sm text-[#111111] focus:border-[#EA580C] focus:outline-none dark:border-[#262626] dark:bg-[#141414] dark:text-[#F5F5F5] dark:focus:border-[#EA580C]";

  if (!unlocked) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#FAFAFA] px-4 transition-colors duration-300 dark:bg-[#000000]">
        <div className="w-full max-w-md rounded-2xl border border-[#E5E5E5] bg-[#FFFFFF] p-8 transition-colors duration-300 dark:border-[#262626] dark:bg-[#0D0D0D]">
          <div className="flex items-center justify-between">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EA580C] text-[#FFFFFF]">
              <Lock className="h-5 w-5" />
            </div>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#525252] hover:text-[#EA580C] dark:text-[#A3A3A3] dark:hover:text-[#F97316]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Kembali</span>
            </Link>
          </div>

          <h1 className="mt-5 text-xl font-bold text-[#111111] dark:text-[#F5F5F5]">
            Panel Admin Portofolio
          </h1>
          <p className="mt-1.5 text-sm text-[#525252] dark:text-[#A3A3A3]">
            Masukkan passcode untuk mengunggah gambar proyek dan memperbarui informasi portofolio Anda.
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="admin-passcode"
                className="mb-1.5 block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#525252] dark:text-[#A3A3A3]"
              >
                Passcode Admin
              </label>
              <input
                id="admin-passcode"
                type="password"
                value={passcodeInput}
                onChange={(e) => setPasscodeInput(e.target.value)}
                placeholder="Masukkan passcode..."
                autoFocus
                className="w-full rounded-xl border border-[#E5E5E5] bg-[#FAFAFA] px-3.5 py-2.5 text-sm text-[#111111] focus:border-[#EA580C] focus:outline-none dark:border-[#262626] dark:bg-[#141414] dark:text-[#F5F5F5]"
              />
              {authError && (
                <p className="mt-1.5 text-xs text-[#DC2626]">{authError}</p>
              )}
            </div>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#111111] px-4 py-2.5 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#EA580C] dark:bg-[#F5F5F5] dark:text-[#000000] dark:hover:bg-[#EA580C] dark:hover:text-[#FFFFFF]"
            >
              <ShieldCheck className="h-4 w-4" />
              <span>Masuk ke Panel Admin</span>
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAFAFA] transition-colors duration-300 dark:bg-[#000000]">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 border-b border-[#E5E5E5] bg-[#FFFFFF]/90 backdrop-blur-md transition-colors duration-300 dark:border-[#262626] dark:bg-[#000000]/90">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E5E5] bg-[#FAFAFA] px-3 py-1.5 font-mono text-xs font-semibold text-[#111111] hover:border-[#EA580C] hover:text-[#EA580C] dark:border-[#262626] dark:bg-[#0D0D0D] dark:text-[#F5F5F5] dark:hover:border-[#EA580C]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Lihat Website</span>
            </Link>
            <div>
              <h1 className="text-sm font-bold text-[#111111] sm:text-base dark:text-[#F5F5F5]">
                Admin CMS Portofolio
              </h1>
              <p className="hidden font-mono text-[10px] text-[#737373] sm:block">
                {dirty
                  ? "Ada perubahan yang belum disimpan"
                  : isCustomized
                  ? "Data kustom aktif (tersimpan di browser)"
                  : "Menggunakan data bawaan src/data/portfolio.ts"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleSave}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#EA580C] px-3.5 py-2 text-xs font-semibold text-[#FFFFFF] transition-colors hover:bg-[#C2410C]"
            >
              <Save className="h-3.5 w-3.5" />
              <span>Simpan</span>
            </button>

            <ThemeToggle />

            <button
              type="button"
              onClick={handleLogout}
              title="Kunci Panel Admin"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E5E5E5] bg-[#FFFFFF] text-[#111111] hover:border-[#DC2626] hover:text-[#DC2626] dark:border-[#262626] dark:bg-[#0D0D0D] dark:text-[#F5F5F5]"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        {saveToast && (
          <div className="mb-6 flex items-center gap-2 rounded-xl border border-[#EA580C] bg-[#EA580C]/10 px-4 py-3 font-mono text-xs font-semibold text-[#EA580C]">
            <Check className="h-4 w-4 shrink-0" />
            <span>{saveToast}</span>
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="mb-8 flex flex-wrap gap-2 border-b border-[#E5E5E5] pb-4 dark:border-[#262626]">
          {(
            [
              { id: "projects", label: "Proyek & Gambar", icon: FolderKanban },
              { id: "biodata", label: "Biodata & Foto", icon: IdCard },
              { id: "profile", label: "Profil & Hero", icon: User },
              { id: "skills", label: "Tech Stack", icon: Code2 },
              { id: "timeline", label: "Pengalaman & Sertifikasi", icon: Briefcase },
              { id: "publish", label: "Ekspor & Backup", icon: Download },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 font-mono text-xs font-medium transition-colors duration-200 ${
                  isActive
                    ? "bg-[#111111] text-[#FFFFFF] dark:bg-[#F5F5F5] dark:text-[#000000]"
                    : "border border-[#E5E5E5] bg-[#FFFFFF] text-[#525252] hover:border-[#111111] hover:text-[#111111] dark:border-[#262626] dark:bg-[#0D0D0D] dark:text-[#A3A3A3] dark:hover:border-[#F5F5F5] dark:hover:text-[#F5F5F5]"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* TAB 1: PROJECTS & IMAGE UPLOADS */}
        {activeTab === "projects" && (
          <ProjectEditor
            projects={activeDraft.projects}
            onChange={(nextProjects) =>
              updateDraft((prev) => ({ ...prev, projects: nextProjects }))
            }
          />
        )}

        {/* TAB 2: BIODATA, FOTO DIRI & RIWAYAT */}
        {activeTab === "biodata" && (
          <BiodataEditor
            biodata={activeDraft.biodata}
            onChange={(nextBiodata) =>
              updateDraft((prev) => ({ ...prev, biodata: nextBiodata }))
            }
          />
        )}

        {/* TAB 2: PROFILE & HERO */}
        {activeTab === "profile" && (
          <div className="space-y-6 rounded-2xl border border-[#E5E5E5] bg-[#FFFFFF] p-6 dark:border-[#262626] dark:bg-[#0D0D0D]">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#525252] dark:text-[#A3A3A3]">
                  Logo / Brand Navbar
                </label>
                <input
                  type="text"
                  value={activeDraft.profile.brandName}
                  onChange={(e) =>
                    updateDraft((prev) => ({
                      ...prev,
                      profile: { ...prev.profile, brandName: e.target.value },
                    }))
                  }
                  className={inputClass}
                />
              </div>
              <div>
                <label className="mb-1 block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#525252] dark:text-[#A3A3A3]">
                  Nama Lengkap
                </label>
                <input
                  type="text"
                  value={activeDraft.profile.fullName}
                  onChange={(e) =>
                    updateDraft((prev) => ({
                      ...prev,
                      profile: { ...prev.profile, fullName: e.target.value },
                      footer: { ...prev.footer, copyrightHolder: e.target.value },
                    }))
                  }
                  className={inputClass}
                />
              </div>
              <div>
                <label className="mb-1 block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#525252] dark:text-[#A3A3A3]">
                  Peran / Jabatan
                </label>
                <input
                  type="text"
                  value={activeDraft.profile.role}
                  onChange={(e) =>
                    updateDraft((prev) => ({
                      ...prev,
                      profile: { ...prev.profile, role: e.target.value },
                    }))
                  }
                  className={inputClass}
                />
              </div>
              <div>
                <label className="mb-1 block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#525252] dark:text-[#A3A3A3]">
                  Lokasi
                </label>
                <input
                  type="text"
                  value={activeDraft.profile.location}
                  onChange={(e) =>
                    updateDraft((prev) => ({
                      ...prev,
                      profile: { ...prev.profile, location: e.target.value },
                    }))
                  }
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#525252] dark:text-[#A3A3A3]">
                Status Ketersediaan (Hero Badge)
              </label>
              <input
                type="text"
                value={activeDraft.profile.availability}
                onChange={(e) =>
                  updateDraft((prev) => ({
                    ...prev,
                    profile: { ...prev.profile, availability: e.target.value },
                  }))
                }
                className={inputClass}
              />
            </div>

            <div>
              <label className="mb-1 block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#525252] dark:text-[#A3A3A3]">
                Hero Headline
              </label>
              <input
                type="text"
                value={activeDraft.profile.headline}
                onChange={(e) =>
                  updateDraft((prev) => ({
                    ...prev,
                    profile: { ...prev.profile, headline: e.target.value },
                  }))
                }
                className={inputClass}
              />
            </div>

            <div>
              <label className="mb-1 block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#525252] dark:text-[#A3A3A3]">
                Hero Sub-headline
              </label>
              <textarea
                rows={3}
                value={activeDraft.profile.subheadline}
                onChange={(e) =>
                  updateDraft((prev) => ({
                    ...prev,
                    profile: { ...prev.profile, subheadline: e.target.value },
                  }))
                }
                className={inputClass}
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#525252] dark:text-[#A3A3A3]">
                  Tentang Saya — Paragraf 1
                </label>
                <textarea
                  rows={4}
                  value={activeDraft.profile.aboutParagraphs[0]}
                  onChange={(e) =>
                    updateDraft((prev) => ({
                      ...prev,
                      profile: {
                        ...prev.profile,
                        aboutParagraphs: [
                          e.target.value,
                          prev.profile.aboutParagraphs[1],
                        ],
                      },
                    }))
                  }
                  className={inputClass}
                />
              </div>
              <div>
                <label className="mb-1 block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#525252] dark:text-[#A3A3A3]">
                  Tentang Saya — Paragraf 2
                </label>
                <textarea
                  rows={4}
                  value={activeDraft.profile.aboutParagraphs[1]}
                  onChange={(e) =>
                    updateDraft((prev) => ({
                      ...prev,
                      profile: {
                        ...prev.profile,
                        aboutParagraphs: [
                          prev.profile.aboutParagraphs[0],
                          e.target.value,
                        ],
                      },
                    }))
                  }
                  className={inputClass}
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <label className="mb-1 block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#525252] dark:text-[#A3A3A3]">
                  Email Kontak
                </label>
                <input
                  type="email"
                  value={activeDraft.profile.email}
                  onChange={(e) =>
                    updateDraft((prev) => ({
                      ...prev,
                      profile: { ...prev.profile, email: e.target.value },
                    }))
                  }
                  className={inputClass}
                />
              </div>
              <div>
                <label className="mb-1 block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#525252] dark:text-[#A3A3A3]">
                  Nomor WhatsApp
                </label>
                <input
                  type="tel"
                  value={activeDraft.profile.whatsappNumber}
                  onChange={(e) =>
                    updateDraft((prev) => ({
                      ...prev,
                      profile: {
                        ...prev.profile,
                        whatsappNumber: e.target.value,
                      },
                    }))
                  }
                  placeholder="082123125788"
                  className={inputClass}
                />
              </div>
              <div>
                <label className="mb-1 block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#525252] dark:text-[#A3A3A3]">
                  URL GitHub
                </label>
                <input
                  type="url"
                  value={activeDraft.profile.githubUrl}
                  onChange={(e) =>
                    updateDraft((prev) => ({
                      ...prev,
                      profile: { ...prev.profile, githubUrl: e.target.value },
                    }))
                  }
                  className={inputClass}
                />
              </div>
              <div>
                <label className="mb-1 block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#525252] dark:text-[#A3A3A3]">
                  URL LinkedIn
                </label>
                <input
                  type="url"
                  value={activeDraft.profile.linkedinUrl}
                  onChange={(e) =>
                    updateDraft((prev) => ({
                      ...prev,
                      profile: { ...prev.profile, linkedinUrl: e.target.value },
                    }))
                  }
                  className={inputClass}
                />
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: SKILLS */}
        {activeTab === "skills" && (
          <div className="grid gap-6 md:grid-cols-3">
            {activeDraft.skills.map((category, idx) => (
              <div
                key={category.id}
                className="space-y-3 rounded-2xl border border-[#E5E5E5] bg-[#FFFFFF] p-5 dark:border-[#262626] dark:bg-[#0D0D0D]"
              >
                <div>
                  <label className="mb-1 block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#525252] dark:text-[#A3A3A3]">
                    Nama Kategori
                  </label>
                  <input
                    type="text"
                    value={category.title}
                    onChange={(e) =>
                      updateDraft((prev) => {
                        const skills = [...prev.skills];
                        skills[idx] = { ...skills[idx], title: e.target.value };
                        return { ...prev, skills };
                      })
                    }
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="mb-1 block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#525252] dark:text-[#A3A3A3]">
                    Subjudul Singkat
                  </label>
                  <input
                    type="text"
                    value={category.subtitle}
                    onChange={(e) =>
                      updateDraft((prev) => {
                        const skills = [...prev.skills];
                        skills[idx] = { ...skills[idx], subtitle: e.target.value };
                        return { ...prev, skills };
                      })
                    }
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="mb-1 block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#525252] dark:text-[#A3A3A3]">
                    Daftar Skill (1 per baris)
                  </label>
                  <textarea
                    rows={8}
                    value={category.items.join("\n")}
                    onChange={(e) =>
                      updateDraft((prev) => {
                        const skills = [...prev.skills];
                        skills[idx] = {
                          ...skills[idx],
                          items: e.target.value
                            .split("\n")
                            .map((s) => s.trim())
                            .filter(Boolean),
                        };
                        return { ...prev, skills };
                      })
                    }
                    className="w-full rounded-xl border border-[#E5E5E5] bg-[#FAFAFA] px-3 py-2 font-mono text-xs text-[#111111] focus:border-[#EA580C] focus:outline-none dark:border-[#262626] dark:bg-[#141414] dark:text-[#F5F5F5]"
                  />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TAB 4: EXPERIENCE & CERTIFICATIONS */}
        {activeTab === "timeline" && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm text-[#525252] dark:text-[#A3A3A3]">
                Kelola daftar pengalaman kerja dan sertifikasi pada timeline vertikal.
              </p>
              <button
                type="button"
                onClick={() => {
                  const newItem: TimelineItem = {
                    id: `tl-${Date.now()}`,
                    type: "experience",
                    title: "Posisi / Sertifikasi Baru",
                    organization: "Nama Perusahaan / Lembaga",
                    period: String(new Date().getFullYear()),
                    description:
                      "Deskripsi singkat tanggung jawab atau cakupan sertifikasi.",
                  };
                  updateDraft((prev) => ({
                    ...prev,
                    timeline: [newItem, ...prev.timeline],
                  }));
                }}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#EA580C] px-3.5 py-2 text-xs font-semibold text-[#FFFFFF] hover:bg-[#C2410C]"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Tambah Item</span>
              </button>
            </div>

            {activeDraft.timeline.map((item, idx) => (
              <div
                key={item.id}
                className="space-y-3 rounded-2xl border border-[#E5E5E5] bg-[#FFFFFF] p-5 dark:border-[#262626] dark:bg-[#0D0D0D]"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <select
                    value={item.type}
                    onChange={(e) =>
                      updateDraft((prev) => {
                        const timeline = [...prev.timeline];
                        timeline[idx] = {
                          ...timeline[idx],
                          type: e.target.value as TimelineItem["type"],
                        };
                        return { ...prev, timeline };
                      })
                    }
                    className="rounded-lg border border-[#E5E5E5] bg-[#FAFAFA] px-3 py-1.5 font-mono text-xs font-semibold text-[#111111] dark:border-[#262626] dark:bg-[#141414] dark:text-[#F5F5F5]"
                  >
                    <option value="experience">Pengalaman Kerja</option>
                    <option value="certification">Sertifikasi</option>
                  </select>

                  <button
                    type="button"
                    onClick={() =>
                      updateDraft((prev) => ({
                        ...prev,
                        timeline: prev.timeline.filter((t) => t.id !== item.id),
                      }))
                    }
                    className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium text-[#DC2626] hover:bg-[#DC2626]/10"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>Hapus</span>
                  </button>
                </div>

                <div className="grid gap-3 sm:grid-cols-3">
                  <input
                    type="text"
                    value={item.title}
                    placeholder="Judul Posisi / Sertifikasi"
                    onChange={(e) =>
                      updateDraft((prev) => {
                        const timeline = [...prev.timeline];
                        timeline[idx] = { ...timeline[idx], title: e.target.value };
                        return { ...prev, timeline };
                      })
                    }
                    className={inputClass}
                  />
                  <input
                    type="text"
                    value={item.organization}
                    placeholder="Perusahaan / Lembaga"
                    onChange={(e) =>
                      updateDraft((prev) => {
                        const timeline = [...prev.timeline];
                        timeline[idx] = {
                          ...timeline[idx],
                          organization: e.target.value,
                        };
                        return { ...prev, timeline };
                      })
                    }
                    className={inputClass}
                  />
                  <input
                    type="text"
                    value={item.period}
                    placeholder="Periode (mis. 2023 — Sekarang)"
                    onChange={(e) =>
                      updateDraft((prev) => {
                        const timeline = [...prev.timeline];
                        timeline[idx] = { ...timeline[idx], period: e.target.value };
                        return { ...prev, timeline };
                      })
                    }
                    className={inputClass}
                  />
                </div>

                <textarea
                  rows={2}
                  value={item.description}
                  placeholder="Deskripsi singkat..."
                  onChange={(e) =>
                    updateDraft((prev) => {
                      const timeline = [...prev.timeline];
                      timeline[idx] = {
                        ...timeline[idx],
                        description: e.target.value,
                      };
                      return { ...prev, timeline };
                    })
                  }
                  className={inputClass}
                />
              </div>
            ))}
          </div>
        )}

        {/* TAB 5: PUBLISH & BACKUP */}
        {activeTab === "publish" && (
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-[#E5E5E5] bg-[#FFFFFF] p-6 dark:border-[#262626] dark:bg-[#0D0D0D]">
              <h3 className="text-base font-bold text-[#111111] dark:text-[#F5F5F5]">
                Publikasi Permanen ke Vercel (Tanpa Database)
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#525252] dark:text-[#A3A3A3]">
                Saat Anda menekan <strong>Simpan</strong>, perubahan langsung tersimpan di browser ini (IndexedDB) agar bisa dipratinjau. Untuk mempublikasikan gambar dan konten baru secara permanen di Vercel Hobby tier:
              </p>
              <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-xs text-[#525252] dark:text-[#D4D4D4]">
                <li>Klik tombol <strong>Unduh src/data/portfolio.ts</strong> di bawah.</li>
                <li>
                  Timpa file <code className="font-mono">src/data/portfolio.ts</code> di repository Anda.
                </li>
                <li>
                  Jalankan <code className="font-mono">git push</code> — Vercel akan otomatis build ulang situs Anda.
                </li>
              </ol>

              <button
                type="button"
                onClick={handleExportTs}
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#EA580C] px-4 py-2.5 text-xs font-semibold text-[#FFFFFF] transition-colors hover:bg-[#C2410C]"
              >
                <Download className="h-4 w-4" />
                <span>Unduh src/data/portfolio.ts</span>
              </button>
            </div>

            <div className="space-y-4 rounded-2xl border border-[#E5E5E5] bg-[#FFFFFF] p-6 dark:border-[#262626] dark:bg-[#0D0D0D]">
              <h3 className="text-base font-bold text-[#111111] dark:text-[#F5F5F5]">
                Backup, Restore & Reset
              </h3>
              <p className="text-sm text-[#525252] dark:text-[#A3A3A3]">
                Cadangkan seluruh data (termasuk gambar proyek yang diunggah) dalam format JSON atau kembalikan ke konten bawaan.
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleExportJson}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#E5E5E5] bg-[#FAFAFA] px-4 py-2 font-mono text-xs font-medium text-[#111111] hover:border-[#111111] dark:border-[#262626] dark:bg-[#141414] dark:text-[#F5F5F5] dark:hover:border-[#F5F5F5]"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Ekspor JSON</span>
                </button>

                <button
                  type="button"
                  onClick={() => importInputRef.current?.click()}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#E5E5E5] bg-[#FAFAFA] px-4 py-2 font-mono text-xs font-medium text-[#111111] hover:border-[#111111] dark:border-[#262626] dark:bg-[#141414] dark:text-[#F5F5F5] dark:hover:border-[#F5F5F5]"
                >
                  <Upload className="h-3.5 w-3.5" />
                  <span>Impor JSON</span>
                </button>
                <input
                  ref={importInputRef}
                  type="file"
                  accept="application/json"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) void handleImportJson(file);
                    e.target.value = "";
                  }}
                />

                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#DC2626]/40 bg-[#DC2626]/5 px-4 py-2 font-mono text-xs font-medium text-[#DC2626] hover:bg-[#DC2626]/10"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Reset Default</span>
                </button>
              </div>

              {importError && (
                <p className="text-xs font-medium text-[#DC2626]">{importError}</p>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
