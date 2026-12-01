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
    githubUrl: string;
    linkedinUrl: string;
    highlights: Array<{ label: string; value: string }>;
  };
  skills: SkillCategory[];
  projects: ProjectItem[];
  timeline: TimelineItem[];
  footer: {
    copyrightHolder: string;
    copyrightYear: string;
    tagline: string;
  };
}

export const defaultPortfolioData: PortfolioData = {
  profile: {
    brandName: "Raka.dev",
    fullName: "Raka Pratama",
    role: "Software & Web Developer",
    availability: "Tersedia untuk proyek strategis & konsultasi sistem",
    location: "Jakarta, Indonesia",
    headline: "Membangun Sistem ERP, Aplikasi Web Kompleks & Infrastruktur IT yang Andal",
    subheadline:
      "Software & Web Developer yang berfokus pada arsitektur perangkat lunak skala bisnis — mulai dari sistem ERP terintegrasi, aplikasi manajemen transaksi finansial, hingga otomasi dan stabilitas infrastruktur server.",
    aboutParagraphs: [
      "Saya adalah Software & Web Developer dengan fokus utama merancang dan mengembangkan sistem informasi bisnis yang terukur, aman, dan mudah dipelihara. Pengalaman saya mencakup siklus penuh pengembangan perangkat lunak: analisis proses bisnis, perancangan basis data relasional, pembuatan API berkinerja tinggi, hingga antarmuka pengguna modern yang responsif.",
      "Selain pengembangan aplikasi seperti sistem ERP, pencatatan transaksi valuta asing, dan portal administrasi berbasis role (RBAC), saya juga menangani kesiapan infrastruktur IT — termasuk containerization, CI/CD, manajemen jaringan internal, serta optimasi performa server agar operasional bisnis berjalan stabil tanpa hambatan.",
    ],
    email: "raka.pratama@example.com",
    githubUrl: "https://github.com/rakapratama-dev",
    linkedinUrl: "https://linkedin.com/in/rakapratama-dev",
    highlights: [
      { label: "Pengalaman", value: "5+ Tahun" },
      { label: "Sistem Enterprise", value: "15+ Modul" },
      { label: "Fokus Utama", value: "ERP & Web App" },
      { label: "Uptime Target", value: "99.9% SLA" },
    ],
  },
  skills: [
    {
      id: "backend-db",
      title: "Backend & Database",
      subtitle: "Arsitektur API, logika bisnis kompleks & integritas data",
      items: [
        "Node.js",
        "TypeScript",
        "Laravel / PHP",
        "REST API & GraphQL",
        "PostgreSQL",
        "MySQL / MariaDB",
        "Prisma & Drizzle ORM",
        "Redis Caching",
      ],
    },
    {
      id: "frontend-ui",
      title: "Frontend & UI",
      subtitle: "Antarmuka dashboard cepat, responsif & aksesibel",
      items: [
        "Next.js (App Router)",
        "React 19",
        "Tailwind CSS",
        "TypeScript Strict",
        "Data Tables & Charts",
        "Form Validation",
        "Responsive Design",
        "Web Performance",
      ],
    },
    {
      id: "tools-infra",
      title: "Tools & Infrastructure",
      subtitle: "Deployment, container, keamanan jaringan & observability",
      items: [
        "Docker & Compose",
        "Linux Server (Ubuntu)",
        "Nginx Reverse Proxy",
        "GitHub Actions CI/CD",
        "Vercel & Cloud VPS",
        "MikroTik & VPN",
        "Automated Backup",
        "Prometheus / Grafana",
      ],
    },
  ],
  projects: [
    {
      id: "erp-manufaktur",
      title: "NexusERP — Sistem ERP Manufaktur & Distribusi",
      category: "Enterprise ERP",
      year: "2026",
      image: "/projects/erp-system.svg",
      problem:
        "Pencatatan inventori gudang, pengadaan barang, dan jurnal akuntansi masih tersebar di berbagai spreadsheet sehingga sering memicu selisih stok dan keterlambatan laporan bulanan.",
      solution:
        "Merancang sistem ERP modular berbasis web yang mengintegrasikan Purchase Order, mutasi gudang real-time, Bill of Materials (BOM), dan penjurnalan otomatis ke buku besar dengan audit trail lengkap.",
      impact: "Memangkas waktu tutup buku bulanan hingga 60% & menekan selisih stok < 0.2%.",
      techStack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Docker"],
      liveUrl: "https://erp-demo.example.com",
      repoUrl: "https://github.com/rakapratama-dev/nexus-erp",
    },
    {
      id: "valas-flow",
      title: "ValasFlow — Manajemen Transaksi & Valuta Asing",
      category: "FinTech / Treasury",
      year: "2025",
      image: "/projects/valas-flow.svg",
      problem:
        "Perubahan kurs mata uang yang dinamis menyulitkan teller menghitung spread jual-beli, mengelola posisi kas multi-currency, serta menyusun pelaporan transaksi rutin secara akurat.",
      solution:
        "Membangun aplikasi transaksi valas dengan rate engine tersentralisasi, kalkulasi otomatis laba-rugi selisih kurs (weighted average), pencatatan KYC nasabah, dan ekspor laporan siap audit.",
      impact: "Memproses 1.200+ transaksi harian dengan akurasi rekonsiliasi kas 100%.",
      techStack: ["Next.js", "Node.js", "PostgreSQL", "Redis", "Tailwind CSS"],
      liveUrl: "https://valasflow-demo.example.com",
      repoUrl: "https://github.com/rakapratama-dev/valas-flow",
    },
    {
      id: "role-gate",
      title: "RoleGate — Portal Administrasi Berbasis Role (RBAC)",
      category: "Access Control & Ops",
      year: "2025",
      image: "/projects/role-gate.svg",
      problem:
        "Perusahaan multi-cabang membutuhkan pemisahan hak akses granular untuk puluhan divisi tanpa risiko kebocoran data sensitif maupun tumpang tindih persetujuan dokumen.",
      solution:
        "Mengembangkan sistem administrasi multi-tenant dengan matriks Role-Based Access Control (RBAC), alur approval berjenjang, manajemen sesi aman, dan log aktivitas real-time setiap aksi pengguna.",
      impact: "Digunakan oleh 180+ staf lintas 8 cabang dengan kepatuhan audit internal penuh.",
      techStack: ["TypeScript", "React", "Laravel", "MySQL", "JWT / RBAC"],
      liveUrl: "https://rolegate-demo.example.com",
      repoUrl: "https://github.com/rakapratama-dev/role-gate-rbac",
    },
    {
      id: "infra-pulse",
      title: "InfraPulse — Monitoring Infrastruktur IT & Asset Desk",
      category: "IT Infrastructure",
      year: "2024",
      image: "/projects/infra-pulse.svg",
      problem:
        "Tim IT kesulitan memantau kesehatan server on-premise, masa berlaku lisensi perangkat, serta tiket gangguan cabang secara terpusat sebelum berdampak ke operasional.",
      solution:
        "Membangun dashboard pemantauan uptime server, inventaris aset IT, dan sistem helpdesk berbasis SLA dengan notifikasi peringatan otomatis ke Telegram/Email saat anomali terdeteksi.",
      impact: "Menurunkan Mean Time to Resolution (MTTR) insiden server sebesar 45%.",
      techStack: ["Next.js", "Node.js", "Linux", "Nginx", "PostgreSQL"],
      liveUrl: "https://infrapulse-demo.example.com",
      repoUrl: "https://github.com/rakapratama-dev/infra-pulse",
    },
  ],
  timeline: [
    {
      id: "exp-1",
      type: "experience",
      title: "Senior Software & Web Developer",
      organization: "PT Solusi Sistem Nusantara",
      period: "2023 — Sekarang",
      description:
        "Memimpin arsitektur dan pengembangan modul inti sistem ERP internal, integrasi API pembayaran/perbankan, serta standardisasi deployment berbasis Docker & CI/CD.",
      highlights: [
        "Migrasi sistem legacy ke Next.js & PostgreSQL dengan peningkatan kecepatan query 3x",
        "Merancang arsitektur RBAC terpadu untuk 6 unit bisnis",
      ],
    },
    {
      id: "exp-2",
      type: "experience",
      title: "Full-Stack Developer & IT Infrastructure",
      organization: "PT Artha Valas Sejahtera",
      period: "2021 — 2023",
      description:
        "Mengembangkan aplikasi pencatatan transaksi valuta asing multi-cabang sekaligus mengelola infrastruktur server Linux, backup otomatis, dan jaringan VPN antar cabang.",
      highlights: [
        "Membangun sistem kas & kurs real-time untuk 10+ loket transaksi",
        "Menjaga ketersediaan server operasional di atas 99.9% uptime",
      ],
    },
    {
      id: "cert-1",
      type: "certification",
      title: "AWS Certified Cloud Practitioner / Cloud Architecture",
      organization: "Amazon Web Services",
      period: "2025",
      description:
        "Validasi kompetensi arsitektur cloud, keamanan infrastruktur, manajemen jaringan, serta efisiensi biaya operasional server.",
    },
    {
      id: "cert-2",
      type: "certification",
      title: "MikroTik Certified Network Associate (MTCNA)",
      organization: "MikroTik",
      period: "2023",
      description:
        "Sertifikasi pengelolaan routing jaringan enterprise, firewall, VPN site-to-site, dan manajemen bandwidth infrastruktur kantor.",
    },
  ],
  footer: {
    copyrightHolder: "Raka Pratama",
    copyrightYear: "2026",
    tagline: "Dibangun dengan Next.js, TypeScript & Tailwind CSS.",
  },
};
