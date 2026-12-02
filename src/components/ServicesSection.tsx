"use client";

import { ArrowUpRight, Layers, Palette, Wrench } from "lucide-react";
import { usePortfolio } from "@/context/PortfolioContext";
import { WhatsAppIcon } from "@/components/BrandIcons";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

function getServiceIcon(id: string) {
  if (id.includes("it")) return Wrench;
  if (id.includes("ui") || id.includes("design")) return Palette;
  return Layers;
}

export function ServicesSection() {
  const { data } = usePortfolio();
  const { services, profile } = data;

  return (
    <section
      id="services"
      className="scroll-mt-20 border-t border-[#E5E5E5] bg-[#FAFAFA] py-20 transition-colors duration-300 sm:py-24 dark:border-[#262626] dark:bg-[#000000]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#EA580C]">
            02.5 / Bisa Bantuin Apa Aja?
          </p>
          <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#111111] sm:text-3xl dark:text-[#F5F5F5]">
            Tiga Hal yang Siap Gue Beresin
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#525252] sm:text-base dark:text-[#A3A3A3]">
            Buat tim kantor, UMKM, maupun proyek personal — pilih aja kebutuhan yang paling cocok, kita obrolin santai.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {services.map((service, idx) => {
            const Icon = getServiceIcon(service.id);
            const waHref = buildWhatsAppUrl(
              profile.whatsappNumber,
              service.waPrompt
            );

            return (
              <div
                key={service.id}
                className="group flex flex-col justify-between rounded-2xl border border-[#E5E5E5] bg-[#FFFFFF] p-6 transition-colors duration-300 hover:border-[#EA580C] dark:border-[#262626] dark:bg-[#0D0D0D] dark:hover:border-[#EA580C]"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#E5E5E5] bg-[#FAFAFA] text-[#EA580C] dark:border-[#262626] dark:bg-[#141414]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="rounded-md border border-[#E5E5E5] bg-[#FAFAFA] px-2.5 py-1 font-mono text-[10px] font-semibold text-[#525252] dark:border-[#262626] dark:bg-[#141414] dark:text-[#A3A3A3]">
                      0{idx + 1} · {service.badge}
                    </span>
                  </div>

                  <h3 className="mt-5 text-lg font-bold tracking-tight text-[#111111] dark:text-[#F5F5F5]">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#525252] dark:text-[#A3A3A3]">
                    {service.description}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-[#E5E5E5] pt-5 dark:border-[#262626]">
                    {service.deliverables.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-xs leading-relaxed text-[#111111] dark:text-[#E5E5E5]"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-xs bg-[#EA580C]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {profile.whatsappNumber && (
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center justify-between rounded-xl border border-[#E5E5E5] bg-[#FAFAFA] px-4 py-2.5 font-mono text-xs font-semibold text-[#111111] transition-colors duration-200 hover:border-[#EA580C] hover:bg-[#EA580C] hover:text-[#FFFFFF] dark:border-[#262626] dark:bg-[#141414] dark:text-[#F5F5F5] dark:hover:border-[#EA580C] dark:hover:bg-[#EA580C] dark:hover:text-[#FFFFFF]"
                  >
                    <span className="inline-flex items-center gap-2">
                      <WhatsAppIcon className="h-3.5 w-3.5" />
                      <span>Tanya layanan ini</span>
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
