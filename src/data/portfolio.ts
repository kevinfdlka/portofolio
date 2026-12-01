export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  items: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  year: string;
  image: string;
  problem: string;
  solution: string;
  impact?: string;
  techStack: string[];
  liveUrl: string;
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
    availability: "Terbuka untuk IT Support, Web Developer & UI/Web Design",
    location: "Indonesia",
    headline:
      "Membangun Aplikasi Web, Manajemen Sistem & Solusi IT Support yang Rapi dan Andal",
    subheadline:
      "Berfokus pada pengembangan Web App, sistem manajemen internal berbasis web, dukungan operasional IT Support, hingga perancangan desain antarmuka (UI/Web Design) yang bersih dan mudah digunakan.",
    aboutParagraphs: [
      "Saya adalah seorang Web Developer, IT Support, sekaligus Desainer Web yang berfokus membangun aplikasi web dan sistem manajemen operasional yang rapi, cepat, serta mudah dipakai tim. Mulai dari perancangan tampilan antarmuka, pengelolaan database, hingga memastikan aplikasi berjalan lancar di lingkungan produksi.",
      "Selain pengembangan Web App dan sistem administrasi berbasis role, saya juga siap menangani kebutuhan IT Support harian — mulai dari troubleshooting perangkat & jaringan, pemeliharaan sistem internal, hingga pembuatan desain visual dan antarmuka digital untuk mendukung produktivitas bisnis.",
    ],
    email: "kevin.fadlika@example.com",
    whatsappNumber: "082123125788",
    githubUrl: "https://github.com/kevinfdlka",
    linkedinUrl: "https://linkedin.com/in/kevinfdlka",
    highlights: [
      { label: "Fokus Utama", value: "Web App & Sistem" },
      { label: "Peran Tersedia", value: "IT Support & Dev" },
      { label: "Keahlian Visual", value: "UI / Web Design" },
      { label: "Komitmen", value: "Responsif & Rapi" },
    ],
  },
  skills: [
    {
      id: "backend-db",
      title: "Web App & Manajemen Sistem",
      subtitle: "Logika aplikasi, pengolahan data & manajemen hak akses",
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
      subtitle: "Antarmuka modern, responsif, bersih & ramah pengguna",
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
      subtitle: "Troubleshooting, pemeliharaan sistem & manajemen jaringan",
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
  projects: [
    {
      id: "sim-operasional",
      title: "OpsCore — Sistem Manajemen Operasional & Inventori",
      category: "Manajemen Sistem",
      year: "2026",
      image: "/projects/erp-system.svg",
      problem:
        "Pencatatan stok barang, pengajuan permintaan internal, dan laporan operasional harian masih dilakukan terpisah di spreadsheet sehingga rawan selisih data dan lambat saat rekap.",
      solution:
        "Membangun aplikasi manajemen sistem terpusat berbasis web yang mengelola data inventori, keluar-masuk barang, persetujuan permintaan, serta ekspor laporan bulanan secara otomatis.",
      impact: "Mempercepat rekap operasional harian hingga 60% & meminimalkan human error.",
      techStack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Tailwind CSS"],
      liveUrl: "https://opscore-demo.example.com",
      repoUrl: "https://github.com/kevinfdlka",
    },
    {
      id: "valas-flow",
      title: "ValasFlow — Manajemen Transaksi & Pencatatan Keuangan",
      category: "Web App Transaksi",
      year: "2025",
      image: "/projects/valas-flow.svg",
      problem:
        "Pencatatan transaksi harian multi-mata uang dan perhitungan selisih kurs secara manual menyulitkan staf dalam melakukan rekonsiliasi kas dan menyusun laporan harian.",
      solution:
        "Merancang aplikasi web pencatatan transaksi dengan kalkulasi otomatis, riwayat transaksi terfilter, cetak bukti transaksi rapi, dan dashboard ringkasan kas real-time.",
      impact: "Memproses ratusan transaksi harian dengan pencatatan yang konsisten dan mudah diaudit.",
      techStack: ["Next.js", "Node.js", "PostgreSQL", "Tailwind CSS"],
      liveUrl: "https://valasflow-demo.example.com",
      repoUrl: "https://github.com/kevinfdlka",
    },
    {
      id: "role-gate",
      title: "RoleGate — Portal Administrasi Berbasis Role (RBAC)",
      category: "Access Control & Ops",
      year: "2025",
      image: "/projects/role-gate.svg",
      problem:
        "Tim lintas divisi membutuhkan pembagian hak akses menu yang jelas agar data penting hanya dapat diakses dan disetujui oleh pihak yang berwenang.",
      solution:
        "Mengembangkan sistem administrasi berbasis role (Admin, Supervisor, Staff) lengkap dengan pengaturan izin granular, alur approval dokumen, serta log aktivitas pengguna.",
      impact: "Menjaga kerapian akses data operasional lintas divisi dengan tampilan antarmuka intuitif.",
      techStack: ["TypeScript", "React", "Laravel", "MySQL", "RBAC"],
      liveUrl: "https://rolegate-demo.example.com",
      repoUrl: "https://github.com/kevinfdlka",
    },
    {
      id: "infra-pulse",
      title: "InfraPulse — Sistem Helpdesk IT Support & Inventaris Aset",
      category: "IT Support & Asset",
      year: "2024",
      image: "/projects/infra-pulse.svg",
      problem:
        "Laporan kendala perangkat kantor dan pelacakan aset komputer/jaringan sebelumnya hanya melalui pesan chat sehingga riwayat perbaikan sering tercecer.",
      solution:
        "Membangun web app ticketing IT Support dan pendataan aset perangkat (PC, printer, router, lisensi) lengkap dengan status penanganan tiket dan riwayat maintenance.",
      impact: "Mempercepat respon penanganan kendala IT serta menertibkan data inventaris perangkat.",
      techStack: ["Next.js", "TypeScript", "PostgreSQL", "IT Support"],
      liveUrl: "https://infrapulse-demo.example.com",
      repoUrl: "https://github.com/kevinfdlka",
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
        "Merancang dan membangun aplikasi web, dashboard manajemen data, website profil perusahaan, serta desain antarmuka UI yang responsif untuk kebutuhan bisnis.",
      highlights: [
        "Mengembangkan aplikasi manajemen operasional, inventori, dan administrasi berbasis role",
        "Mengerjakan desain UI/UX hingga implementasi frontend & backend siap deploy",
      ],
    },
    {
      id: "exp-2",
      type: "experience",
      title: "IT Support & System Maintenance",
      organization: "Operasional & Dukungan Teknis",
      period: "2021 — 2023",
      description:
        "Menangani troubleshooting hardware/software, instalasi dan pemeliharaan jaringan lokal kantor, backup data rutin, serta pendampingan teknis pengguna.",
      highlights: [
        "Menjaga stabilitas perangkat kerja, printer, jaringan LAN/Wi-Fi, dan sistem harian",
        "Mendokumentasikan inventaris aset IT dan panduan penggunaan sistem bagi staf",
      ],
    },
    {
      id: "cert-1",
      type: "certification",
      title: "Web Development & Modern Frontend Engineering",
      organization: "Sertifikasi Kompetensi Web",
      period: "2025",
      description:
        "Pendalaman pengembangan aplikasi web modern menggunakan React, Next.js, TypeScript, manajemen database, dan praktik desain antarmuka responsif.",
    },
    {
      id: "cert-2",
      type: "certification",
      title: "IT Support & Network Administration Fundamentals",
      organization: "Sertifikasi Infrastruktur & Support",
      period: "2023",
      description:
        "Penguasaan diagnosa perangkat keras/lunak, administrasi sistem operasi, konfigurasi jaringan dasar, dan manajemen keamanan operasional.",
    },
  ],
  biodata: {
    photo: "/profile-placeholder.svg",
    summary:
      "Siap berkontribusi secara penuh waktu (full-time), kontrak, maupun proyek lepas untuk posisi IT Support, Web Developer, dan UI/Web Designer. Terbiasa belajar cepat, komunikatif dengan tim non-teknis, dan teliti terhadap detail tampilan maupun fungsi sistem.",
    openToRoles: [
      "IT Support",
      "Web Developer",
      "Manajemen Sistem",
      "UI / Web Design",
    ],
    details: [
      { label: "Nama Lengkap", value: "Kevin Fadlika" },
      { label: "Domisili", value: "Indonesia" },
      { label: "Fokus Bidang", value: "Web App, Manajemen Sistem, IT Support & Design" },
      { label: "Bahasa", value: "Bahasa Indonesia (Aktif), English (Teknis)" },
      { label: "Ketersediaan", value: "Full-time / Remote / Onsite / Freelance" },
    ],
    education: [
      {
        id: "edu-1",
        institution: "Universitas / Institusi Pendidikan Anda",
        degree: "Teknik Informatika / Sistem Informasi",
        period: "2020 — 2024",
        note: "Fokus pada rekayasa perangkat lunak, pemrograman web, manajemen basis data, dan jaringan komputer.",
      },
      {
        id: "edu-2",
        institution: "SMA / SMK Anda",
        degree: "Teknik Komputer & Jaringan / IPA",
        period: "2017 — 2020",
        note: "Dasar perakitan perangkat, troubleshooting sistem operasi, dan desain grafis.",
      },
    ],
  },
  footer: {
    copyrightHolder: "Kevin Fadlika",
    copyrightYear: "2026",
    tagline: "Dibangun dengan Next.js, TypeScript & Tailwind CSS.",
  },
};
