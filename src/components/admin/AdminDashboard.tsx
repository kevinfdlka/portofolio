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
  Lock,
  LogOut,
  Moon,
  Plus,
  RotateCcw,
  Save,
  ShieldCheck,
  Sun,
  Trash2,
  Upload,
  User,
} from "lucide-react";
import { usePortfolio } from "@/context/PortfolioContext";
import { useTheme } from "@/context/ThemeContext";
import type { PortfolioData, TimelineItem } from "@/data/portfolio";
import {
  generatePortfolioTsFile,
  triggerFileDownload,
} from "@/lib/storage";
import { ProjectEditor } from "@/components/admin/ProjectEditor";

type AdminTab = "projects" | "profile" | "skills" | "timeline" | "publish";

const SESSION_AUTH_KEY = "portfolio_admin_unlocked_v1";
const EXPECTED_PASSCODE =
  process.env.NEXT_PUBLIC_ADMIN_PASSCODE?.trim() || "admin123";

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
  const { theme, toggleTheme } = useTheme();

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

  // Sinkronkan draft saat pertama kali data terhidrasi & user belum mulai mengedit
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
      setAuthError("Passcode tidak cocok. Default: admin123");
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

  if (!unlocked) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4 dark:bg-slate-950">
        <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-600 text-white">
              <Lock className="h-5 w-5" />
            </div>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Kembali ke Portofolio</span>
            </Link>
          </div>

          <h1 className="mt-5 text-xl font-bold text-slate-900 dark:text-white">
            Panel Admin Portofolio
          </h1>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
            Masukkan passcode untuk mengunggah gambar proyek dan memperbarui informasi portofolio Anda.
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="admin-passcode"
                className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300"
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
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
              {authError && (
                <p className="mt-1.5 text-xs text-rose-500">{authError}</p>
              )}
            </div>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-700"
            >
              <ShieldCheck className="h-4 w-4" />
              <span>Masuk ke Panel Admin</span>
            </button>
          </form>

          <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400">
            <p className="font-semibold text-slate-800 dark:text-slate-200">
              Info Akses Default:
            </p>
            <p className="mt-1">
              Passcode bawaan adalah{" "}
              <code className="rounded bg-slate-200 px-1.5 py-0.5 font-mono text-slate-900 dark:bg-slate-800 dark:text-indigo-300">
                admin123
              </code>
              . Untuk mengganti passcode di Vercel, tambahkan Environment Variable{" "}
              <code className="font-mono">NEXT_PUBLIC_ADMIN_PASSCODE</code>.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/90">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-indigo-300 hover:text-indigo-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-indigo-400"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Lihat Website</span>
            </Link>
            <div>
              <h1 className="text-sm font-bold text-slate-900 sm:text-base dark:text-white">
                Admin CMS Portofolio
              </h1>
              <p className="hidden text-[11px] text-slate-500 sm:block dark:text-slate-400">
                {dirty
                  ? "Ada perubahan yang belum disimpan"
                  : isCustomized
                  ? "Menggunakan data kustom tersimpan di browser"
                  : "Menggunakan data bawaan src/data/portfolio.ts"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleSave}
              className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700"
            >
              <Save className="h-3.5 w-3.5" />
              <span>Simpan</span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Ubah tema"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
            >
              {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <button
              type="button"
              onClick={handleLogout}
              title="Kunci Panel Admin"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:border-rose-300 hover:text-rose-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        {saveToast && (
          <div className="mb-6 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-semibold text-emerald-800 dark:border-emerald-800/60 dark:bg-emerald-950/40 dark:text-emerald-300">
            <Check className="h-4 w-4 shrink-0" />
            <span>{saveToast}</span>
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="mb-8 flex flex-wrap gap-2 border-b border-slate-200 pb-4 dark:border-slate-800">
          {(
            [
              { id: "projects", label: "Proyek & Gambar", icon: FolderKanban },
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
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition-colors ${
                  isActive
                    ? "bg-indigo-600 text-white"
                    : "border border-slate-200 bg-white text-slate-700 hover:border-indigo-300 hover:text-indigo-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-indigo-400"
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

        {/* TAB 2: PROFILE & HERO */}
        {activeTab === "profile" && (
          <div className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/60">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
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
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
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
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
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
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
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
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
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
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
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
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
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
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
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
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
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
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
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
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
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
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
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
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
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
                className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/60"
              >
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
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
                    className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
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
                    className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-950"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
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
                    className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 font-mono text-xs dark:border-slate-700 dark:bg-slate-950"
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
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Kelola daftar pengalaman kerja dan sertifikasi yang tampil pada timeline vertikal.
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
                    description: "Deskripsi singkat tanggung jawab atau cakupan sertifikasi.",
                  };
                  updateDraft((prev) => ({
                    ...prev,
                    timeline: [newItem, ...prev.timeline],
                  }));
                }}
                className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-indigo-700"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Tambah Item</span>
              </button>
            </div>

            {activeDraft.timeline.map((item, idx) => (
              <div
                key={item.id}
                className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/60"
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
                    className="rounded-lg border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-semibold dark:border-slate-700 dark:bg-slate-950"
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
                    className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40"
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
                    className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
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
                    className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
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
                    className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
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
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
                />
              </div>
            ))}
          </div>
        )}

        {/* TAB 5: PUBLISH & BACKUP */}
        {activeTab === "publish" && (
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/60">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Publikasi Permanen ke Vercel (Tanpa Database)
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Saat Anda menekan <strong>Simpan</strong>, perubahan langsung tersimpan di browser ini (IndexedDB) agar bisa langsung dipratinjau. Untuk mempublikasikan gambar dan konten baru ke seluruh pengunjung secara permanen di Vercel Hobby tier:
              </p>
              <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-xs text-slate-600 dark:text-slate-300">
                <li>Klik tombol <strong>Unduh portfolio.ts</strong> di bawah.</li>
                <li>
                  Timpa file <code className="font-mono">src/data/portfolio.ts</code> di repository Anda.
                </li>
                <li>
                  Jalankan <code className="font-mono">git push</code> — Vercel akan otomatis membangun ulang situs Anda.
                </li>
              </ol>

              <button
                type="button"
                onClick={handleExportTs}
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-indigo-700"
              >
                <Download className="h-4 w-4" />
                <span>Unduh src/data/portfolio.ts</span>
              </button>
            </div>

            <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/60">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Backup, Restore & Reset
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Cadangkan seluruh data (termasuk gambar proyek yang diunggah) dalam format JSON atau kembalikan ke konten bawaan.
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleExportJson}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Ekspor JSON</span>
                </button>

                <button
                  type="button"
                  onClick={() => importInputRef.current?.click()}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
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
                  className="inline-flex items-center gap-2 rounded-xl border border-rose-300 bg-rose-50 px-4 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-100 dark:border-rose-800/70 dark:bg-rose-950/40 dark:text-rose-300"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Reset Default</span>
                </button>
              </div>

              {importError && (
                <p className="text-xs font-medium text-rose-500">{importError}</p>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
