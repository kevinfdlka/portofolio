"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

export type AvatarVariant =
  | "hero"
  | "about"
  | "skills"
  | "projects"
  | "experience"
  | "contact";

export interface AnimatedAvatarProps {
  variant: AvatarVariant;
  /** Ukuran preset komponen avatar */
  size?: "sm" | "md" | "lg";
  /** Tampilkan label mono kecil di bawah/samping avatar */
  showCaption?: boolean;
  /**
   * Opsional: isi dengan URL gambar kustom (PNG/WebP/GIF) jika nanti ingin
   * mengganti SVG bawaan. Untuk Lottie (.json), cukup pasang <Lottie /> di
   * blok custom render di bawah.
   */
  customSrc?: string;
  customAlt?: string;
  className?: string;
}

const VARIANT_META: Record<
  AvatarVariant,
  { caption: string; hoverCaption: string; ariaLabel: string }
> = {
  hero: {
    caption: "Halo, siap membangun sistem!",
    hoverCaption: "Salam kenal — mari kolaborasi",
    ariaLabel: "Avatar karakter sedang melambai menyapa",
  },
  about: {
    caption: "Kopi + arsitektur bersih",
    hoverCaption: "Fokus pada solusi jangka panjang",
    ariaLabel: "Avatar karakter memegang kopi dan laptop",
  },
  skills: {
    caption: "Mode rekayasa sistem",
    hoverCaption: "Full-stack & infrastruktur siap",
    ariaLabel: "Avatar karakter berkacamata dengan ikon gear",
  },
  projects: {
    caption: "Studi kasus produksi",
    hoverCaption: "Dibangun untuk trafik & data nyata",
    ariaLabel: "Avatar karakter mempresentasikan antarmuka proyek",
  },
  experience: {
    caption: "Rekam jejak & sertifikasi",
    hoverCaption: "Teruji di lingkungan enterprise",
    ariaLabel: "Avatar karakter dengan lencana pencapaian dan grafik naik",
  },
  contact: {
    caption: "Kirim pesan kapan saja",
    hoverCaption: "Respon cepat via email",
    ariaLabel: "Avatar karakter memegang pesawat kertas pesan",
  },
};

const SIZE_CLASSES: Record<"sm" | "md" | "lg", string> = {
  sm: "h-20 w-20",
  md: "h-28 w-28",
  lg: "h-44 w-44 sm:h-52 sm:w-52",
};

export function AnimatedAvatar({
  variant,
  size = "md",
  showCaption = false,
  customSrc,
  customAlt,
  className = "",
}: AnimatedAvatarProps) {
  const [hovered, setHovered] = useState(false);
  const meta = VARIANT_META[variant];

  return (
    <motion.div
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 320, damping: 20 }}
      className={`group inline-flex flex-col items-center gap-2.5 select-none ${className}`}
    >
      <div
        className={`relative flex items-center justify-center overflow-hidden rounded-2xl border border-[#E5E5E5] bg-[#FFFFFF] transition-colors duration-300 group-hover:border-[#EA580C] dark:border-[#262626] dark:bg-[#0D0D0D] dark:group-hover:border-[#EA580C] ${SIZE_CLASSES[size]}`}
      >
        {/*
          EXTENSION POINT:
          Jika suatu saat ingin memakai animasi Lottie (.json), impor lottie-react
          lalu render <Lottie animationData={...} loop /> di sini berdasarkan `variant`.
        */}
        {customSrc ? (
          <Image
            src={customSrc}
            alt={customAlt ?? meta.ariaLabel}
            fill
            unoptimized={
              customSrc.startsWith("data:") || customSrc.startsWith("http")
            }
            className="object-cover"
          />
        ) : (
          <motion.svg
            viewBox="0 0 160 160"
            fill="none"
            role="img"
            aria-label={meta.ariaLabel}
            className="h-full w-full text-[#111111] dark:text-[#F5F5F5]"
            animate={{ y: [0, -3, 0] }}
            transition={{
              duration: 4.2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            {/* Subtle Architectural Corner Marks */}
            <path
              d="M14 22V14H22M138 14H146V22M146 138V146H138M22 146H14V138"
              stroke="currentColor"
              strokeOpacity="0.16"
              strokeWidth="1.5"
              strokeLinecap="round"
            />

            {/* Variant-Specific Background Motifs */}
            {variant === "skills" && (
              <motion.g
                style={{ originX: "126px", originY: "36px" }}
                animate={{ rotate: hovered ? 180 : 360 }}
                transition={{
                  duration: hovered ? 2.5 : 10,
                  repeat: Infinity,
                  ease: "linear",
                }}
              >
                <circle
                  cx="126"
                  cy="36"
                  r="10"
                  stroke="#EA580C"
                  strokeWidth="2.2"
                />
                <circle cx="126" cy="36" r="3.5" fill="#EA580C" />
                <path
                  d="M126 22V25M126 47V50M112 36H115M137 36H140M116 26L118.5 28.5M133.5 43.5L136 46M136 26L133.5 28.5M118.5 43.5L116 46"
                  stroke="#EA580C"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              </motion.g>
            )}

            {variant === "experience" && (
              <g>
                <motion.rect
                  x="116"
                  y="44"
                  width="6"
                  height="14"
                  rx="2"
                  fill="currentColor"
                  fillOpacity="0.25"
                  animate={{ scaleY: hovered ? 1.15 : 1 }}
                  style={{ originY: "58px" }}
                />
                <motion.rect
                  x="125"
                  y="36"
                  width="6"
                  height="22"
                  rx="2"
                  fill="currentColor"
                  fillOpacity="0.5"
                  animate={{ scaleY: hovered ? 1.15 : 1 }}
                  style={{ originY: "58px" }}
                />
                <motion.rect
                  x="134"
                  y="26"
                  width="6"
                  height="32"
                  rx="2"
                  fill="#EA580C"
                  animate={{ scaleY: hovered ? 1.12 : 1 }}
                  style={{ originY: "58px" }}
                />
              </g>
            )}

            {variant === "hero" && (
              <motion.g
                animate={{ y: hovered ? -3 : 0, opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 2.4, repeat: Infinity }}
              >
                <rect
                  x="18"
                  y="24"
                  width="32"
                  height="18"
                  rx="5"
                  fill="#EA580C"
                  fillOpacity="0.14"
                  stroke="#EA580C"
                  strokeWidth="1.5"
                />
                <path
                  d="M27 30L31 33L27 36M34 36H41"
                  stroke="#EA580C"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </motion.g>
            )}

            {/* Torso / Hoodie */}
            <path
              d="M42 146C42 117 58 104 80 104C102 104 118 117 118 146"
              fill={
                variant === "hero" || variant === "projects"
                  ? "#EA580C"
                  : "currentColor"
              }
              fillOpacity={
                variant === "hero" || variant === "projects" ? "0.95" : "0.1"
              }
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
            />

            {/* Hoodie Collar & Strings */}
            <path
              d="M66 105C70 112 90 112 94 105"
              stroke={
                variant === "hero" || variant === "projects"
                  ? "#FFFFFF"
                  : "currentColor"
              }
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M73 111V124M87 111V122"
              stroke={
                variant === "hero" || variant === "projects"
                  ? "#FFFFFF"
                  : "#EA580C"
              }
              strokeWidth="2"
              strokeLinecap="round"
            />

            {/* Neck */}
            <rect
              x="72"
              y="91"
              width="16"
              height="16"
              rx="6"
              fill="#F3D6C0"
              stroke="currentColor"
              strokeWidth="2.2"
            />

            {/* Head Group (tilts gently on hover) */}
            <motion.g
              style={{ originX: "80px", originY: "72px" }}
              animate={{ rotate: hovered ? -4 : 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 16 }}
            >
              {/* Ears */}
              <circle
                cx="51"
                cy="69"
                r="6"
                fill="#F3D6C0"
                stroke="currentColor"
                strokeWidth="2.2"
              />
              <circle
                cx="109"
                cy="69"
                r="6"
                fill="#F3D6C0"
                stroke="currentColor"
                strokeWidth="2.2"
              />

              {/* Face */}
              <rect
                x="53"
                y="38"
                width="54"
                height="58"
                rx="24"
                fill="#F9E2D0"
                stroke="currentColor"
                strokeWidth="2.5"
              />

              {/* Modern Short Hair */}
              <path
                d="M52 60C51 42 64 31 81 32C97 32 108 42 108 59C103 52 96 49 88 49C77 49 69 44 62 49C57 52 55 56 52 60Z"
                fill="#171717"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinejoin="round"
              />

              {/* Eyebrows */}
              <path
                d="M65 59C67 57.5 71 57.5 73 59M87 59C89 57.5 93 57.5 95 59"
                stroke="#171717"
                strokeWidth="2"
                strokeLinecap="round"
              />

              {/* Blinking Eyes */}
              <motion.g
                style={{ originX: "80px", originY: "67px" }}
                animate={{ scaleY: [1, 1, 0.12, 1, 1] }}
                transition={{
                  duration: 4.5,
                  repeat: Infinity,
                  times: [0, 0.88, 0.92, 0.96, 1],
                }}
              >
                <circle cx="69" cy="67" r="3" fill="#171717" />
                <circle cx="91" cy="67" r="3" fill="#171717" />
              </motion.g>

              {/* Glasses for Skills & Projects variants */}
              {(variant === "skills" || variant === "projects") && (
                <g>
                  <rect
                    x="60"
                    y="61"
                    width="18"
                    height="12"
                    rx="3.5"
                    fill="#FFFFFF"
                    fillOpacity="0.25"
                    stroke={hovered ? "#EA580C" : "#171717"}
                    strokeWidth="2.2"
                  />
                  <rect
                    x="82"
                    y="61"
                    width="18"
                    height="12"
                    rx="3.5"
                    fill="#FFFFFF"
                    fillOpacity="0.25"
                    stroke={hovered ? "#EA580C" : "#171717"}
                    strokeWidth="2.2"
                  />
                  <path
                    d="M78 67H82"
                    stroke={hovered ? "#EA580C" : "#171717"}
                    strokeWidth="2.2"
                  />
                </g>
              )}

              {/* Subtle Cheek Blush */}
              <circle cx="62" cy="75" r="3" fill="#EA580C" fillOpacity="0.18" />
              <circle cx="98" cy="75" r="3" fill="#EA580C" fillOpacity="0.18" />

              {/* Expression / Mouth */}
              {variant === "skills" ? (
                <path
                  d="M75 81H85"
                  stroke="#171717"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              ) : (
                <path
                  d={
                    hovered
                      ? "M72 79C75 84.5 85 84.5 88 79"
                      : "M73 80C76 83.5 84 83.5 87 80"
                  }
                  stroke="#171717"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              )}
            </motion.g>

            {/* VARIANT PROPS */}

            {/* 1. HERO: Waving Hand */}
            {variant === "hero" && (
              <motion.g
                style={{ originX: "124px", originY: "110px" }}
                animate={{
                  rotate: hovered ? [0, -24, 16, -20, 0] : [0, -14, 10, -10, 0],
                }}
                transition={{
                  duration: hovered ? 0.9 : 2.2,
                  repeat: Infinity,
                  repeatDelay: hovered ? 0.2 : 1.4,
                  ease: "easeInOut",
                }}
              >
                <path
                  d="M118 112L127 92"
                  stroke="currentColor"
                  strokeWidth="7"
                  strokeLinecap="round"
                />
                <circle
                  cx="130"
                  cy="86"
                  r="9"
                  fill="#F9E2D0"
                  stroke="currentColor"
                  strokeWidth="2.2"
                />
                <path
                  d="M126 83V78M130 82V76M134 83V79"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </motion.g>
            )}

            {/* 2. ABOUT: Coffee Mug + Laptop */}
            {variant === "about" && (
              <g>
                {/* Laptop Base */}
                <rect
                  x="26"
                  y="116"
                  width="54"
                  height="30"
                  rx="4"
                  fill="#171717"
                  stroke="currentColor"
                  strokeWidth="2"
                />
                <circle cx="53" cy="131" r="3" fill="#EA580C" />
                {/* Coffee Mug */}
                <rect
                  x="104"
                  y="118"
                  width="24"
                  height="24"
                  rx="4"
                  fill="#EA580C"
                  stroke="currentColor"
                  strokeWidth="2"
                />
                <path
                  d="M128 123H132C134.5 123 136 125 136 127.5C136 130 134.5 132 132 132H128"
                  stroke="currentColor"
                  strokeWidth="2"
                />
                {/* Rising Steam */}
                <motion.path
                  d="M112 113C110 109 114 106 112 102"
                  stroke="#EA580C"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  animate={{ y: [0, -5, 0], opacity: [0.3, 1, 0.3] }}
                  transition={{ duration: 2.2, repeat: Infinity }}
                />
                <motion.path
                  d="M120 113C118 109 122 106 120 102"
                  stroke="#EA580C"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  animate={{ y: [0, -6, 0], opacity: [0.2, 0.9, 0.2] }}
                  transition={{ duration: 2.2, delay: 0.6, repeat: Infinity }}
                />
              </g>
            )}

            {/* 3. SKILLS: Terminal Badge */}
            {variant === "skills" && (
              <motion.g
                animate={{ y: hovered ? -3 : 0 }}
                transition={{ type: "spring", stiffness: 300, damping: 18 }}
              >
                <rect
                  x="18"
                  y="112"
                  width="46"
                  height="26"
                  rx="6"
                  fill="#111111"
                  stroke="#EA580C"
                  strokeWidth="2"
                />
                <path
                  d="M31 121L26 125L31 129M51 121L56 125L51 129M43 119L39 131"
                  stroke="#FFFFFF"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </motion.g>
            )}

            {/* 4. PROJECTS: Floating UI Blueprint Card */}
            {variant === "projects" && (
              <motion.g
                animate={{ y: hovered ? -4 : [0, -2, 0] }}
                transition={{
                  duration: hovered ? 0.3 : 3,
                  repeat: hovered ? 0 : Infinity,
                }}
              >
                <rect
                  x="98"
                  y="108"
                  width="44"
                  height="34"
                  rx="6"
                  fill="#FFFFFF"
                  stroke="currentColor"
                  strokeWidth="2"
                />
                <rect x="104" y="114" width="16" height="4" rx="2" fill="#111111" />
                <motion.circle
                  cx="134"
                  cy="116"
                  r="3"
                  fill="#EA580C"
                  animate={{ opacity: [1, 0.35, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
                <rect x="104" y="123" width="32" height="5" rx="2" fill="#E5E5E5" />
                <rect x="104" y="131" width="22" height="5" rx="2" fill="#EA580C" />
              </motion.g>
            )}

            {/* 5. EXPERIENCE: Star Badge on Lapel */}
            {variant === "experience" && (
              <motion.g
                style={{ originX: "96px", originY: "125px" }}
                animate={{ scale: hovered ? 1.18 : 1 }}
                transition={{ type: "spring", stiffness: 320, damping: 14 }}
              >
                <circle
                  cx="96"
                  cy="125"
                  r="10"
                  fill="#EA580C"
                  stroke="currentColor"
                  strokeWidth="2"
                />
                <path
                  d="M96 119L97.8 122.8L102 123.3L99 126.2L99.7 130.3L96 128.3L92.3 130.3L93 126.2L90 123.3L94.2 122.8L96 119Z"
                  fill="#FFFFFF"
                />
              </motion.g>
            )}

            {/* 6. CONTACT: Paper Plane */}
            {variant === "contact" && (
              <g>
                <path
                  d="M104 128C110 122 114 114 120 108"
                  stroke="#EA580C"
                  strokeWidth="1.6"
                  strokeDasharray="3 3"
                  strokeLinecap="round"
                />
                <motion.g
                  animate={{
                    x: hovered ? 6 : [0, 3, 0],
                    y: hovered ? -6 : [0, -3, 0],
                  }}
                  transition={{
                    duration: hovered ? 0.35 : 2.6,
                    repeat: hovered ? 0 : Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <path
                    d="M112 104L142 90L132 120L124 110L112 104Z"
                    fill="#EA580C"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M142 90L124 110"
                    stroke="#FFFFFF"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                </motion.g>
              </g>
            )}
          </motion.svg>
        )}
      </div>

      {showCaption && (
        <span className="font-mono text-[11px] font-medium tracking-tight text-[#525252] transition-colors duration-200 group-hover:text-[#EA580C] dark:text-[#A3A3A3] dark:group-hover:text-[#F97316]">
          {hovered ? meta.hoverCaption : meta.caption}
        </span>
      )}
    </motion.div>
  );
}
