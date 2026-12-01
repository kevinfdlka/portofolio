"use client";

import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { usePortfolio } from "@/context/PortfolioContext";
import { GitHubIcon, LinkedInIcon, WhatsAppIcon } from "@/components/BrandIcons";
import { AnimatedAvatar } from "@/components/AnimatedAvatar";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function HeroSection() {
  const { data } = usePortfolio();
  const { profile } = data;
  const whatsappHref = buildWhatsAppUrl(
    profile.whatsappNumber,
    `Halo ${profile.fullName}! Habis liat web portofoliomu nih, boleh ngobrol sebentar?`
  );

  return (
    <section
      id="top"
      className="border-b border-[#E5E5E5] bg-[#FFFFFF] transition-colors duration-300 dark:border-[#262626] dark:bg-[#000000]"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Editorial Column */}
          <div className="lg:col-span-8">
            <div className="mb-6 inline-flex flex-wrap items-center gap-2.5 rounded-full border border-[#E5E5E5] bg-[#FAFAFA] px-3.5 py-1.5 transition-colors duration-300 dark:border-[#262626] dark:bg-[#0D0D0D]">
              <span className="h-2 w-2 rounded-full bg-[#EA580C]" />
              <span className="font-mono text-[11px] font-medium text-[#111111] dark:text-[#F5F5F5]">
                {profile.availability}
              </span>
              <span className="hidden text-[#D4D4D4] sm:inline dark:text-[#262626]">
                /
              </span>
              <span className="hidden items-center gap-1 font-mono text-[11px] text-[#737373] sm:inline-flex dark:text-[#A3A3A3]">
                <MapPin className="h-3 w-3" />
                {profile.location}
              </span>
            </div>

            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#EA580C]">
              {profile.fullName} — {profile.role}
            </p>

            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#111111] sm:text-5xl sm:leading-[1.1] dark:text-[#F5F5F5]">
              {profile.headline}
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#525252] sm:text-lg dark:text-[#A3A3A3]">
              {profile.subheadline}
            </p>

            {/* CTA Buttons & Social Links */}
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-[#111111] px-5 py-3 text-sm font-semibold text-[#FFFFFF] transition-colors duration-200 hover:bg-[#EA580C] dark:bg-[#F5F5F5] dark:text-[#000000] dark:hover:bg-[#EA580C] dark:hover:text-[#FFFFFF]"
              >
                <span>Cek Karya</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-[#E5E5E5] bg-[#FFFFFF] px-5 py-3 text-sm font-semibold text-[#111111] transition-colors duration-200 hover:border-[#111111] dark:border-[#262626] dark:bg-[#0D0D0D] dark:text-[#F5F5F5] dark:hover:border-[#F5F5F5]"
              >
                <Mail className="h-4 w-4" />
                <span>Ngobrol Yuk</span>
              </a>

              <div className="flex items-center gap-2 sm:ml-2">
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Profil GitHub"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#E5E5E5] bg-[#FAFAFA] text-[#111111] transition-colors duration-200 hover:border-[#EA580C] hover:text-[#EA580C] dark:border-[#262626] dark:bg-[#0D0D0D] dark:text-[#F5F5F5] dark:hover:border-[#EA580C] dark:hover:text-[#F97316]"
                >
                  <GitHubIcon className="h-5 w-5" />
                </a>
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Profil LinkedIn"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#E5E5E5] bg-[#FAFAFA] text-[#111111] transition-colors duration-200 hover:border-[#EA580C] hover:text-[#EA580C] dark:border-[#262626] dark:bg-[#0D0D0D] dark:text-[#F5F5F5] dark:hover:border-[#EA580C] dark:hover:text-[#F97316]"
                >
                  <LinkedInIcon className="h-5 w-5" />
                </a>
                {profile.whatsappNumber && (
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Chat WhatsApp ${profile.whatsappNumber}`}
                    title={`WhatsApp: ${profile.whatsappNumber}`}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#E5E5E5] bg-[#FAFAFA] text-[#111111] transition-colors duration-200 hover:border-[#EA580C] hover:text-[#EA580C] dark:border-[#262626] dark:bg-[#0D0D0D] dark:text-[#F5F5F5] dark:hover:border-[#EA580C] dark:hover:text-[#F97316]"
                  >
                    <WhatsAppIcon className="h-5 w-5" />
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Hero Avatar */}
          <div className="flex justify-start lg:col-span-4 lg:justify-end">
            <div className="rounded-3xl border border-[#E5E5E5] bg-[#FAFAFA] p-5 transition-colors duration-300 dark:border-[#262626] dark:bg-[#0D0D0D]">
              <AnimatedAvatar variant="hero" size="lg" showCaption />
            </div>
          </div>
        </div>

        {/* Architectural Metric Strip */}
        <div className="mt-16 grid grid-cols-2 divide-x divide-y divide-[#E5E5E5] overflow-hidden rounded-2xl border border-[#E5E5E5] bg-[#FAFAFA] transition-colors duration-300 sm:grid-cols-4 sm:divide-y-0 dark:divide-[#262626] dark:border-[#262626] dark:bg-[#0D0D0D]">
          {profile.highlights.map((item) => (
            <div key={item.label} className="p-5 sm:p-6">
              <p className="text-xl font-bold tracking-tight text-[#111111] sm:text-2xl dark:text-[#F5F5F5]">
                {item.value}
              </p>
              <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-[#737373] dark:text-[#A3A3A3]">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
