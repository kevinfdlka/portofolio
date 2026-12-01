"use client";

import Image from "next/image";
import { ArrowUpRight, GraduationCap, UserCheck } from "lucide-react";
import { usePortfolio } from "@/context/PortfolioContext";
import { WhatsAppIcon } from "@/components/BrandIcons";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function BiodataSection() {
  const { data } = usePortfolio();
  const { biodata, profile } = data;
  const whatsappHref = buildWhatsAppUrl(
    profile.whatsappNumber,
    `Halo ${profile.fullName}, saya ingin menghubungi Anda dari website portofolio.`
  );

  const isDataOrExternal =
    biodata.photo.startsWith("data:") ||
    biodata.photo.startsWith("http://") ||
    biodata.photo.startsWith("https://");

  return (
    <section
      id="biodata"
      className="scroll-mt-20 border-t border-[#E5E5E5] bg-[#FAFAFA] py-20 transition-colors duration-300 sm:py-24 dark:border-[#262626] dark:bg-[#000000]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mb-12 max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#EA580C]">
            06 / Data Diri & Riwayat
          </p>
          <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#111111] sm:text-3xl dark:text-[#F5F5F5]">
            Profil Singkat & Latar Belakang
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#525252] sm:text-base dark:text-[#A3A3A3]">
            Ringkasan data diri, ketersediaan peran, dan riwayat pendidikan.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left: Personal Portrait Photo Card */}
          <div className="lg:col-span-4">
            <div className="overflow-hidden rounded-2xl border border-[#E5E5E5] bg-[#FFFFFF] transition-colors duration-300 dark:border-[#262626] dark:bg-[#0D0D0D]">
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#141414]">
                {biodata.photo ? (
                  <Image
                    src={biodata.photo}
                    alt={`Foto profil ${profile.fullName}`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    unoptimized={isDataOrExternal}
                    className="object-cover"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center font-mono text-xs text-[#737373]">
                    Belum ada foto profil
                  </div>
                )}

                <div className="absolute right-3 bottom-3 left-3 rounded-xl border border-[#262626] bg-[#000000]/80 px-3.5 py-2.5 backdrop-blur-sm">
                  <p className="text-sm font-bold text-[#F5F5F5]">
                    {profile.fullName}
                  </p>
                  <p className="font-mono text-[10px] text-[#EA580C]">
                    {profile.role}
                  </p>
                </div>
              </div>

              <div className="p-5">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[#737373]">
                  Terbuka Untuk Posisi
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {biodata.openToRoles.map((role) => (
                    <span
                      key={role}
                      className="rounded-md border border-[#E5E5E5] bg-[#FAFAFA] px-2.5 py-1 font-mono text-[11px] font-medium text-[#111111] dark:border-[#262626] dark:bg-[#141414] dark:text-[#F5F5F5]"
                    >
                      {role}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Structured Personal Info + Education History */}
          <div className="flex flex-col gap-6 lg:col-span-8">
            {/* Personal Details Card */}
            <div className="rounded-2xl border border-[#E5E5E5] bg-[#FFFFFF] p-6 transition-colors duration-300 dark:border-[#262626] dark:bg-[#0D0D0D]">
              <div className="mb-4 flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E5E5E5] bg-[#FAFAFA] text-[#EA580C] dark:border-[#262626] dark:bg-[#141414]">
                  <UserCheck className="h-4 w-4" />
                </span>
                <h3 className="text-base font-bold text-[#111111] dark:text-[#F5F5F5]">
                  Data Diri & Ketersediaan
                </h3>
              </div>

              <p className="text-sm leading-relaxed text-[#525252] dark:text-[#A3A3A3]">
                {biodata.summary}
              </p>

              <dl className="mt-5 divide-y divide-[#E5E5E5] border-t border-[#E5E5E5] dark:divide-[#262626] dark:border-[#262626]">
                {biodata.details.map((row) => (
                  <div
                    key={row.label}
                    className="grid gap-1 py-3 sm:grid-cols-12 sm:gap-4"
                  >
                    <dt className="font-mono text-xs font-medium text-[#737373] sm:col-span-4 dark:text-[#A3A3A3]">
                      {row.label}
                    </dt>
                    <dd className="text-sm font-semibold text-[#111111] sm:col-span-8 dark:text-[#F5F5F5]">
                      {row.value}
                    </dd>
                  </div>
                ))}

                {profile.whatsappNumber && (
                  <div className="grid gap-1 py-3 sm:grid-cols-12 sm:items-center sm:gap-4">
                    <dt className="font-mono text-xs font-medium text-[#737373] sm:col-span-4 dark:text-[#A3A3A3]">
                      WhatsApp
                    </dt>
                    <dd className="sm:col-span-8">
                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-2 font-mono text-sm font-semibold text-[#111111] transition-colors hover:text-[#EA580C] dark:text-[#F5F5F5] dark:hover:text-[#F97316]"
                      >
                        <WhatsAppIcon className="h-4 w-4 text-[#EA580C]" />
                        <span>{profile.whatsappNumber}</span>
                        <span className="inline-flex items-center gap-0.5 rounded-md border border-[#E5E5E5] bg-[#FAFAFA] px-2 py-0.5 text-[10px] font-medium text-[#525252] transition-colors group-hover:border-[#EA580C] group-hover:text-[#EA580C] dark:border-[#262626] dark:bg-[#141414] dark:text-[#A3A3A3]">
                          Chat Langsung
                          <ArrowUpRight className="h-3 w-3" />
                        </span>
                      </a>
                    </dd>
                  </div>
                )}
              </dl>
            </div>

            {/* Education / Background History Card */}
            <div className="rounded-2xl border border-[#E5E5E5] bg-[#FFFFFF] p-6 transition-colors duration-300 dark:border-[#262626] dark:bg-[#0D0D0D]">
              <div className="mb-5 flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E5E5E5] bg-[#FAFAFA] text-[#EA580C] dark:border-[#262626] dark:bg-[#141414]">
                  <GraduationCap className="h-4 w-4" />
                </span>
                <h3 className="text-base font-bold text-[#111111] dark:text-[#F5F5F5]">
                  Riwayat Pendidikan
                </h3>
              </div>

              <div className="space-y-4">
                {biodata.education.map((edu) => (
                  <div
                    key={edu.id}
                    className="rounded-xl border border-[#E5E5E5] bg-[#FAFAFA] p-4 dark:border-[#262626] dark:bg-[#141414]"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-sm font-bold text-[#111111] dark:text-[#F5F5F5]">
                        {edu.institution}
                      </p>
                      <span className="font-mono text-xs text-[#EA580C]">
                        {edu.period}
                      </span>
                    </div>
                    <p className="mt-1 font-mono text-xs font-medium text-[#525252] dark:text-[#D4D4D4]">
                      {edu.degree}
                    </p>
                    {edu.note && (
                      <p className="mt-2 text-xs leading-relaxed text-[#737373] dark:text-[#A3A3A3]">
                        {edu.note}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
