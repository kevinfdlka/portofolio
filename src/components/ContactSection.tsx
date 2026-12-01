"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, Check, Copy, Mail, MapPin, Send } from "lucide-react";
import { usePortfolio } from "@/context/PortfolioContext";
import { GitHubIcon, LinkedInIcon, WhatsAppIcon } from "@/components/BrandIcons";
import { AnimatedAvatar } from "@/components/AnimatedAvatar";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function ContactSection() {
  const { data } = usePortfolio();
  const { profile } = data;

  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (form.name.trim().length < 2) {
      next.name = "Isi nama minimal 2 huruf dulu ya.";
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email.trim())) {
      next.email = "Format email-nya belum pas nih, coba cek lagi.";
    }
    if (form.message.trim().length < 10) {
      next.message = "Ceritain dikit lagi dong, minimal 10 karakter biar kebayang.";
    }
    return next;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;
    setSubmitted(true);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = profile.email;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  const mailtoHref = `mailto:${profile.email}?subject=${encodeURIComponent(
    form.subject || `Diskusi Proyek dari ${form.name}`
  )}&body=${encodeURIComponent(
    `Halo ${profile.fullName},\n\nNama: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
  )}`;

  const directWhatsAppHref = buildWhatsAppUrl(
    profile.whatsappNumber,
    `Halo ${profile.fullName}! Mau ngobrol dong soal kerjaan / proyek IT atau Web nih.`
  );

  const formWhatsAppHref = buildWhatsAppUrl(
    profile.whatsappNumber,
    `Halo ${profile.fullName},\n\nNama: ${form.name}\nEmail: ${form.email}${
      form.subject ? `\nTopik: ${form.subject}` : ""
    }\n\n${form.message}`
  );

  return (
    <section
      id="contact"
      className="scroll-mt-20 border-t border-[#E5E5E5] bg-[#FFFFFF] py-20 transition-colors duration-300 sm:py-24 dark:border-[#262626] dark:bg-[#000000]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left Column */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#EA580C]">
              05 / Ngobrol Yuk
            </p>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#111111] sm:text-3xl dark:text-[#F5F5F5]">
              Lagi butuh bantuan IT atau mau bikin web? Chat aja!
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#525252] sm:text-base dark:text-[#A3A3A3]">
              Gak usah sungkan — mau tanya soal lowongan IT Support, bikin Web App, manajemen sistem, atau desain UI, langsung sapa aja lewat WA atau form di samping.
            </p>

            <div className="mt-6">
              <AnimatedAvatar variant="contact" size="sm" showCaption />
            </div>

            {/* Direct WhatsApp CTA Card */}
            {profile.whatsappNumber && (
              <a
                href={directWhatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-7 flex items-center justify-between gap-4 rounded-2xl border border-[#EA580C] bg-[#EA580C] p-5 text-[#FFFFFF] transition-colors duration-200 hover:bg-[#C2410C]"
              >
                <div className="flex items-center gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFFFFF]/15">
                    <WhatsAppIcon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[#FFFFFF]/80">
                      Fast Respon
                    </p>
                    <p className="mt-0.5 text-sm font-bold">
                      Langsung Chat di WhatsApp
                    </p>
                    <p className="font-mono text-xs text-[#FFFFFF]/90">
                      {profile.whatsappNumber}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-5 w-5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            )}

            {/* Direct Email + Copy Button */}
            <div className="mt-4 rounded-2xl border border-[#E5E5E5] bg-[#FAFAFA] p-5 transition-colors duration-300 dark:border-[#262626] dark:bg-[#0D0D0D]">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[#737373]">
                Atau Kirim Email
              </p>
              <div className="mt-2.5 flex flex-wrap items-center justify-between gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#111111] hover:text-[#EA580C] dark:text-[#F5F5F5] dark:hover:text-[#F97316]"
                >
                  <Mail className="h-4 w-4 text-[#EA580C]" />
                  <span className="break-all">{profile.email}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono text-xs font-semibold transition-colors duration-200 ${
                    copied
                      ? "bg-[#EA580C] text-[#FFFFFF]"
                      : "border border-[#E5E5E5] bg-[#FFFFFF] text-[#111111] hover:border-[#111111] dark:border-[#262626] dark:bg-[#141414] dark:text-[#F5F5F5] dark:hover:border-[#F5F5F5]"
                  }`}
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>Udah Kesalin!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Salin Email</span>
                    </>
                  )}
                </button>
              </div>

              <div className="mt-4 flex items-center gap-2 border-t border-[#E5E5E5] pt-4 font-mono text-xs text-[#737373] dark:border-[#262626] dark:text-[#A3A3A3]">
                <MapPin className="h-3.5 w-3.5" />
                <span>{profile.location}</span>
              </div>
            </div>

            <div className="mt-5 flex items-center gap-3">
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[#E5E5E5] bg-[#FFFFFF] px-4 py-2.5 font-mono text-xs font-medium text-[#111111] transition-colors hover:border-[#EA580C] hover:text-[#EA580C] dark:border-[#262626] dark:bg-[#0D0D0D] dark:text-[#F5F5F5] dark:hover:border-[#EA580C] dark:hover:text-[#F97316]"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>GitHub</span>
              </a>
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[#E5E5E5] bg-[#FFFFFF] px-4 py-2.5 font-mono text-xs font-medium text-[#111111] transition-colors hover:border-[#EA580C] hover:text-[#EA580C] dark:border-[#262626] dark:bg-[#0D0D0D] dark:text-[#F5F5F5] dark:hover:border-[#EA580C] dark:hover:text-[#F97316]"
              >
                <LinkedInIcon className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#E5E5E5] bg-[#FAFAFA] p-6 transition-colors duration-300 sm:p-8 dark:border-[#262626] dark:bg-[#0D0D0D]">
              {submitted ? (
                <div className="py-10 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#EA580C] text-[#FFFFFF]">
                    <Check className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-[#111111] dark:text-[#F5F5F5]">
                    Sip, Pesan Siap Meluncur!
                  </h3>
                  <p className="mx-auto mt-2 max-w-md text-sm text-[#525252] dark:text-[#A3A3A3]">
                    Makasih ya,{" "}
                    <span className="font-semibold text-[#111111] dark:text-[#F5F5F5]">
                      {form.name}
                    </span>
                    ! Tinggal pilih mau kirim lewat WhatsApp biar cepet dibales, atau lewat Email.
                  </p>
                  <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                    {profile.whatsappNumber && (
                      <a
                        href={formWhatsAppHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl bg-[#EA580C] px-5 py-2.5 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#C2410C]"
                      >
                        <WhatsAppIcon className="h-4 w-4" />
                        <span>Kirim via WhatsApp</span>
                      </a>
                    )}
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#111111] px-5 py-2.5 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#EA580C] dark:bg-[#F5F5F5] dark:text-[#000000] dark:hover:bg-[#EA580C] dark:hover:text-[#FFFFFF]"
                    >
                      <Mail className="h-4 w-4" />
                      <span>Kirim via Email</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setForm({ name: "", email: "", subject: "", message: "" });
                      }}
                      className="rounded-xl border border-[#E5E5E5] bg-[#FFFFFF] px-5 py-2.5 text-sm font-semibold text-[#111111] transition-colors hover:border-[#111111] dark:border-[#262626] dark:bg-[#141414] dark:text-[#F5F5F5] dark:hover:border-[#F5F5F5]"
                    >
                      Tulis Lagi
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#525252] dark:text-[#A3A3A3]"
                      >
                        Nama Kamu <span className="text-[#EA580C]">*</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={form.name}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, name: e.target.value }));
                          if (errors.name)
                            setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        placeholder="Misal: Budi"
                        className={`w-full rounded-xl border bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#111111] placeholder:text-[#A3A3A3] focus:outline-none dark:bg-[#141414] dark:text-[#F5F5F5] dark:placeholder:text-[#525252] ${
                          errors.name
                            ? "border-[#DC2626]"
                            : "border-[#E5E5E5] focus:border-[#EA580C] dark:border-[#262626] dark:focus:border-[#EA580C]"
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs text-[#DC2626]">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-1.5 block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#525252] dark:text-[#A3A3A3]"
                      >
                        Email Kamu <span className="text-[#EA580C]">*</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, email: e.target.value }));
                          if (errors.email)
                            setErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        placeholder="budi@email.com"
                        className={`w-full rounded-xl border bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#111111] placeholder:text-[#A3A3A3] focus:outline-none dark:bg-[#141414] dark:text-[#F5F5F5] dark:placeholder:text-[#525252] ${
                          errors.email
                            ? "border-[#DC2626]"
                            : "border-[#E5E5E5] focus:border-[#EA580C] dark:border-[#262626] dark:focus:border-[#EA580C]"
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-[#DC2626]">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="mb-1.5 block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#525252] dark:text-[#A3A3A3]"
                    >
                      Mau Bahas Apa Nih?
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={form.subject}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, subject: e.target.value }))
                      }
                      placeholder="Misal: Lagi cari IT Support / Mau bikin Web App / Desain UI"
                      className="w-full rounded-xl border border-[#E5E5E5] bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#111111] placeholder:text-[#A3A3A3] focus:border-[#EA580C] focus:outline-none dark:border-[#262626] dark:bg-[#141414] dark:text-[#F5F5F5] dark:placeholder:text-[#525252] dark:focus:border-[#EA580C]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-1.5 block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#525252] dark:text-[#A3A3A3]"
                    >
                      Ceritain Detailnya <span className="text-[#EA580C]">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={form.message}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, message: e.target.value }));
                        if (errors.message)
                          setErrors((prev) => ({ ...prev, message: undefined }));
                      }}
                      placeholder="Tulis santai aja — lagi butuh sistem apa, deadline kapan, atau ada kendala apa yang mau diberesin bareng..."
                      className={`w-full resize-y rounded-xl border bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#111111] placeholder:text-[#A3A3A3] focus:outline-none dark:bg-[#141414] dark:text-[#F5F5F5] dark:placeholder:text-[#525252] ${
                        errors.message
                          ? "border-[#DC2626]"
                          : "border-[#E5E5E5] focus:border-[#EA580C] dark:border-[#262626] dark:focus:border-[#EA580C]"
                      }`}
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs text-[#DC2626]">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#111111] px-5 py-3 text-sm font-semibold text-[#FFFFFF] transition-colors duration-200 hover:bg-[#EA580C] sm:w-auto dark:bg-[#F5F5F5] dark:text-[#000000] dark:hover:bg-[#EA580C] dark:hover:text-[#FFFFFF]"
                  >
                    <Send className="h-4 w-4" />
                    <span>Gas Kirim Pesan</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
