export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  items: string[];
}

export interface ServiceItem {
  id: string;
  title: string;
  badge: string;
  description: string;
  deliverables: string[];
  waPrompt: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  year: string;
  image: string;
  /** Screenshot tambahan yang ditampilkan saat pengunjung klik "Liat Detail & Preview" */
  gallery?: string[];
  problem: string;
  solution: string;
  impact?: string;
  techStack: string[];
  /** Kosongkan jika proyek bersifat internal / private (tidak dibuka ke publik) */
  liveUrl: string;
  /** Kosongkan jika source code bersifat private */
  repoUrl: string;
}

export interface TimelineItem {
  id: string;
  type: "experience" | "certification";
  title: string;
  organization: string;
  period: string;
  description: string;
  highlights?: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  period: string;
  note?: string;
}

export interface BiodataInfo {
  photo: string;
  summary: string;
  openToRoles: string[];
  details: Array<{ label: string; value: string }>;
  education: EducationItem[];
}

export interface PortfolioData {
  profile: {
    brandName: string;
    fullName: string;
    role: string;
    availability: string;
    location: string;
    headline: string;
    subheadline: string;
    aboutParagraphs: [string, string];
    email: string;
    whatsappNumber: string;
    githubUrl: string;
    linkedinUrl: string;
    highlights: Array<{ label: string; value: string }>;
  };
  skills: SkillCategory[];
  services: ServiceItem[];
  projects: ProjectItem[];
  timeline: TimelineItem[];
  biodata: BiodataInfo;
  footer: {
    copyrightHolder: string;
    copyrightYear: string;
    tagline: string;
  };
}

export const defaultPortfolioData: PortfolioData = {
  profile: {
    brandName: "Kevin.dev",
    fullName: "Kevin Fadlika",
    role: "IT Support, Web Developer & UI Designer",
    availability: "Open buat IT Support, Web Dev & UI/Web Design",
    location: "Indonesia",
    headline: "Bikin Web App Rapi, Sistem Jalan Mulus, IT Aman Terkendali.",
    subheadline:
      "Fokus ngembangin aplikasi web, manajemen sistem, bantuin urusan IT Support harian, sampai desain antarmuka biar kerjaan tim gak ribet dan makin sat-set.",
    aboutParagraphs: [
      "Kenalin, gue Kevin — Web Developer, IT Support, sekaligus tukang desain web yang suka bikin aplikasi dan sistem manajemen jadi rapi, ngebut, dan gampang dipake siapa aja. Mulai dari ngerancang tampilan yang enak dilihat, ngatur database biar gak berantakan, sampai pastiin aplikasinya jalan mulus pas dipakai kerja.",
      "Selain ngoding Web App dan sistem berbasis role, gue juga siap banget turun tangan buat urusan IT Support — mulai dari beresin kendala laptop/PC & jaringan kantor, jaga sistem tetap aman, sampai bikin desain UI/web biar tampilan digital makin kece dan gak bikin bingung user.",
    ],
    email: "kevin.fadlika@example.com",
    whatsappNumber: "082123125788",
    githubUrl: "https://github.com/kevinfdlka",
    linkedinUrl: "https://linkedin.com/in/kevinfdlka",
    highlights: [
      { label: "Fokus Utama", value: "Web App & Sistem" },
      { label: "Siap Gas Buat", value: "IT Support & Dev" },
      { label: "Bisa Desain", value: "UI / Web Design" },
      { label: "Gaya Kerja", value: "Sat-set & Rapi" },
    ],
  },
  skills: [
    {
      id: "backend-db",
      title: "Web App & Manajemen Sistem",
      subtitle:
        "Bikin logika aplikasi, ngolah data & atur hak akses biar gak acak-acakan",
      items: [
        "Next.js (App Router)",
        "Node.js & TypeScript",
        "Laravel / PHP",
        "REST API",
        "PostgreSQL",
        "MySQL / MariaDB",
        "Prisma ORM",
        "Role-Based Access (RBAC)",
      ],
    },
    {
      id: "frontend-ui",
      title: "Frontend & UI / Web Design",
      subtitle:
        "Tampilan bersih, responsif, dan nyaman banget dipake di HP maupun laptop",
      items: [
        "React & Next.js",
        "Tailwind CSS",
        "Figma UI Design",
        "Wireframing & Prototyping",
        "Responsive Web Design",
        "Design System",
        "Landing Page & Dashboard",
        "Desain Grafis Dasar",
      ],
    },
    {
      id: "tools-infra",
      title: "IT Support & Infrastructure",
      subtitle:
        "Beresin kendala perangkat, jaringan kantor, sampai deploy web aman",
      items: [
        "Hardware & Software Support",
        "Windows & Linux Admin",
        "Jaringan LAN / Wi-Fi / VPN",
        "MikroTik Dasar",
        "Backup & Recovery Data",
        "Git & GitHub",
        "Vercel & VPS Deployment",
        "Asset & Helpdesk Ticketing",
      ],
    },
  ],
  services: [
    {
      id: "srv-it-support",
      title: "IT Support & Maintenance",
      badge: "Operasional Aman",
      description:
        "Bantuin beresin kendala harian perangkat & jaringan biar tim gak keganggu masalah teknis.",
      deliverables: [
        "Troubleshooting PC, laptop, printer & software",
        "Setup & perawatan jaringan LAN / Wi-Fi / VPN",
        "Inventaris aset IT, backup rutin & helpdesk",
      ],
      waPrompt: "Halo Kevin! Mau tanya-tanya soal bantuan / posisi IT Support nih.",
    },
    {
      id: "srv-web-system",
      title: "Web App & Manajemen Sistem",
      badge: "Kerja Lebih Sat-set",
      description:
        "Bikin aplikasi web custom buat ngatur data, stok, transaksi, hingga portal admin berbasis role.",
      deliverables: [
        "Dashboard manajemen data & laporan otomatis",
        "Sistem login & pembagian hak akses (RBAC)",
        "Deploy rapi, cepat, dan gampang dipakai tim",
      ],
      waPrompt:
        "Halo Kevin! Mau ngobrol soal pembuatan Web App / Manajemen Sistem nih.",
    },
    {
      id: "srv-ui-design",
      title: "UI / Web Design",
      badge: "Tampilan Kece & Rapi",
      description:
        "Rancang tampilan website, landing page, atau redesign dashboard biar modern dan gampang dipahami user.",
      deliverables: [
        "Desain UI responsif untuk HP & desktop (Figma)",
        "Company profile, portofolio & landing page",
        "Redesign tampilan sistem lama biar lebih fresh",
      ],
      waPrompt: "Halo Kevin! Mau diskusi soal jasa / proyek UI & Web Design nih.",
    },
  ],
  projects: [
    {
      id: "sim-operasional",
      title: "OpsCore — Sistem Manajemen Operasional & Stok",
      category: "Manajemen Sistem",
      year: "2026",
      image: "/projects/erp-system.svg",
      gallery: [],
      problem:
        "Catetan stok barang, request internal, sampai laporan harian masih mencar-mencar di banyak file Excel. Jadinya sering selisih angka dan bikin pusing tiap mau rekap.",
      solution:
        "Dibikinin satu web manajemen terpusat buat pantau barang keluar-masuk, approval permintaan, sampai download laporan otomatis cuma sekali klik.",
      impact: "Rekap harian jadi 60% lebih cepet dan drama salah ketik jauh berkurang.",
      techStack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Tailwind CSS"],
      liveUrl: "",
      repoUrl: "",
    },
    {
      id: "valas-flow",
      title: "ValasFlow — Web Pencatatan Transaksi & Kas",
      category: "Web App",
      year: "2025",
      image: "/projects/valas-flow.svg",
      gallery: [],
      problem:
        "Ngitung transaksi multi-mata uang sama ngecek kas harian secara manual rawan banget bikin selisih dan makan waktu pas tutup hari.",
      solution:
        "Dirancangin web transaksi dengan hitungan otomatis, filter riwayat yang gampang dicari, cetak struk rapi, plus ringkasan kas real-time.",
      impact: "Ratusan transaksi harian kecatat rapi dan gampang dicek kapan aja.",
      techStack: ["Next.js", "Node.js", "PostgreSQL", "Tailwind CSS"],
      liveUrl: "",
      repoUrl: "",
    },
    {
      id: "role-gate",
      title: "RoleGate — Portal Admin Berbasis Role (RBAC)",
      category: "UI Design & Web",
      year: "2025",
      image: "/projects/role-gate.svg",
      gallery: [],
      problem:
        "Tim beda divisi butuh batasan akses menu yang jelas biar data penting gak sembarangan dibuka atau salah pencet sama pihak yang gak berwenang.",
      solution:
        "Bikin sistem admin multi-role (Admin, Supervisor, Staff) dengan pengaturan izin per menu, alur approval berjenjang, dan riwayat aktivitas lengkap.",
      impact: "Hak akses lintas divisi jadi rapi, aman, dan gampang dipantau.",
      techStack: ["TypeScript", "React", "Laravel", "MySQL", "RBAC"],
      liveUrl: "",
      repoUrl: "",
    },
    {
      id: "infra-pulse",
      title: "InfraPulse — Helpdesk IT Support & Data Aset",
      category: "IT Support",
      year: "2024",
      image: "/projects/infra-pulse.svg",
      gallery: [],
      problem:
        "Lapor kendala PC, printer, atau Wi-Fi sebelumnya cuma lewat chat grup, alhasil sering tenggelam dan data perangkat kantor jadi gak ke-track.",
      solution:
        "Dibangunin web ticketing IT Support plus pendataan aset (PC, printer, router, lisensi) lengkap sama status pengerjaan dan riwayat servisnya.",
      impact:
        "Penanganan kendala IT jadi lebih cepat ketauan dan aset kantor tertib semua.",
      techStack: ["Next.js", "TypeScript", "PostgreSQL", "IT Support"],
      liveUrl: "",
      repoUrl: "",
    },
  ],
  timeline: [
    {
      id: "exp-1",
      type: "experience",
      title: "Web Developer & Manajemen Sistem",
      organization: "Proyek Mandiri & Freelance",
      period: "2023 — Sekarang",
      description:
        "Ngerjain berbagai aplikasi web, dashboard manajemen data, website profil bisnis, sampai desain UI yang bersih dan enak dipake di semua ukuran layar.",
      highlights: [
        "Bikin aplikasi manajemen operasional, inventori, dan portal admin berbasis role",
        "Pegang dari tahap desain tampilan (UI) sampai koding frontend, backend & deploy",
      ],
    },
    {
      id: "exp-2",
      type: "experience",
      title: "IT Support & System Maintenance",
      organization: "Operasional & Dukungan Teknis",
      period: "2021 — 2023",
      description:
        "Standby beresin kendala hardware/software, ngurus jaringan lokal kantor, backup data rutin, plus bantuin rekan kerja biar gak mentok masalah teknis.",
      highlights: [
        "Jaga PC kerja, printer, jaringan LAN/Wi-Fi, dan sistem harian biar aman terus",
        "Bikin catatan inventaris aset IT dan panduan simpel buat staf non-teknis",
      ],
    },
    {
      id: "cert-1",
      type: "certification",
      title: "Web Development & Modern Frontend Engineering",
      organization: "Sertifikasi Kompetensi Web",
      period: "2025",
      description:
        "Upgrade skill bikin aplikasi web modern pakai React, Next.js, TypeScript, manajemen database, dan desain antarmuka yang responsif.",
    },
    {
      id: "cert-2",
      type: "certification",
      title: "IT Support & Network Administration Fundamentals",
      organization: "Sertifikasi Infrastruktur & Support",
      period: "2023",
      description:
        "Bekal diagnosa hardware/software, administrasi OS, setting jaringan dasar, dan praktik keamanan operasional harian.",
    },
  ],
  biodata: {
    photo: "/profile-placeholder.svg",
    summary:
      "Siap gabung full-time, kontrak, atau proyek lepas buat posisi IT Support, Web Developer, Manajemen Sistem, sampai UI/Web Designer. Gampang adaptasi, enak diajak diskusi bareng tim non-teknis, dan detail banget soal kerapian sistem maupun tampilan.",
    openToRoles: [
      "IT Support",
      "Web Developer",
      "Manajemen Sistem",
      "UI / Web Design",
    ],
    details: [
      { label: "Nama Lengkap", value: "Kevin Fadlika" },
      { label: "Domisili", value: "Indonesia" },
      {
        label: "Fokus Bidang",
        value: "Web App, Manajemen Sistem, IT Support & Design",
      },
      { label: "Bahasa", value: "Indonesia (Aktif), English (Teknis)" },
      { label: "Ketersediaan", value: "Full-time / Remote / Onsite / Freelance" },
    ],
    education: [
      {
        id: "edu-1",
        institution: "Universitas / Institusi Pendidikan Anda",
        degree: "Teknik Informatika / Sistem Informasi",
        period: "2020 — 2024",
        note: "Fokus belajar ngoding web, manajemen database, rekayasa perangkat lunak, dan jaringan komputer.",
      },
      {
        id: "edu-2",
        institution: "SMA / SMK Anda",
        degree: "Teknik Komputer & Jaringan / IPA",
        period: "2017 — 2020",
        note: "Belajar rakit & benerin perangkat, instalasi OS, jaringan dasar, dan desain grafis.",
      },
    ],
  },
  footer: {
    copyrightHolder: "Kevin Fadlika",
    copyrightYear: "2026",
    tagline:
      "Diracik pakai Next.js, TypeScript & Tailwind CSS — ringan, ngebut, anti lemot.",
  },
};
