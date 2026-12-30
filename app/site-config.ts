/**
 * EDIT SEMUA KONTEN DI FILE INI.
 * Ganti nama, bio, tautan, gambar, dan daftar proyek tanpa menyentuh layout.
 *
 * GAMBAR:
 * Setiap proyek/organisasi punya objek `images`. Kosongkan `cover` kalau foto
 * belum ada — kartu otomatis memakai placeholder gradient + monogram.
 * Taruh file di: public/assets/projects/<slug>/cover.jpg (atau .png)
 *               public/assets/organizations/<slug>/cover.jpg
 */

export type FolderKey = "projects" | "coursework" | "certificates" | "organizations";
export type FilterKey = "all" | FolderKey;

export type ProjectStatus = "Completed" | "In Progress";

export type ProjectLinkKind = "demo" | "github" | "docs" | "reference";

export type ProjectLink = {
  kind: ProjectLinkKind;
  /** Label opsional. Kalau kosong, dipakai label default per `kind`. */
  label?: string;
  href: string;
};

export type ProjectImages = {
  /** Cover untuk kartu + header modal. Kosong = placeholder gradient. */
  cover?: string;
  /** Screenshot tambahan, tampil sebagai galeri di modal detail. */
  gallery?: string[];
};

export type ProjectBrand = {
  tagline: string;
  supportingTagline?: string;
  visualDirection?: string;
  personality?: string;
};

export type ProjectDetail = {
  problem?: string;
  objectives?: string[];
  /** Tanggung jawab / fokus kerja. */
  responsibilities?: string[];
  contributions?: string[];
  /** Proses pengembangan atau arsitektur. */
  process?: string[];
  outcomes?: string[];
  brand?: ProjectBrand;
  /** Catatan penting, mis. batas kontribusi pribadi vs tim. */
  note?: string;
};

export type ProjectItem = {
  slug: string;
  title: string;
  category: Exclude<FolderKey, "organizations">;
  status: ProjectStatus;
  /** Kosongkan kalau tahun belum terverifikasi. */
  year?: string;
  /** Peran spesifik. Kosongkan kalau belum terverifikasi. */
  role?: string;
  /** Fokus project, mis. "Backend Development". */
  focus?: string;
  client?: string;
  team?: string;
  description: string;
  tags: string[];
  /** Gradient placeholder + monogram untuk thumbnail. */
  thumbnail: { from: string; to: string; monogram: string };
  images: ProjectImages;
  links?: ProjectLink[];
  detail: ProjectDetail;
};

export type Organization = {
  slug: string;
  name: string;
  position: string;
  period: string;
  focus?: string;
  description: string;
  responsibilities?: string[];
  impact?: string[];
  /** Link dokumentasi organisasi (Drive/Notion). Kosong = tombol tidak tampil. */
  documentationUrl?: string;
  /** Foto kegiatan. Kosong = galeri tidak tampil. */
  photos?: string[];
  thumbnail: { from: string; to: string; monogram: string };
  images: ProjectImages;
  links?: ProjectLink[];
};

export type PortfolioEntry =
  | { kind: "project"; slug: string; project: ProjectItem }
  | { kind: "organization"; slug: string; organization: Organization };

export type FolderThumb = {
  title: string;
  thumbnail: { from: string; to: string; monogram: string };
  image?: string;
};

export const CATEGORY_LABEL: Record<ProjectItem["category"], string> = {
  projects: "Project",
  coursework: "Coursework",
  certificates: "Certificate",
};

export const LINK_LABEL: Record<ProjectLinkKind, string> = {
  demo: "Live Demo",
  github: "GitHub Repository",
  docs: "Documentation (Google Drive)",
  reference: "Reference",
};

/** Urutan tampil kartu di grid Selected Work. */
export const FILTER_ORDER: FilterKey[] = [
  "projects",
  "coursework",
  "organizations",
  "certificates",
];

export const site = {
  name: "Alfi Fauzi",
  shortName: "Alfi",
  initials: "AF",
  role: "Information Systems Student · Full-Stack & Data",
  greeting: "Hi, I'm",
  heroTitle: "BUILDING SYSTEMS, SOLVING PROBLEMS.",
  heroEyebrow: "Final-Year Information Systems Student",
  heroSubtitle:
    "Information Systems student building practical web applications with a focus on automation, usability, and real-world impact.",
  bio: "I'm a final-year Information Systems student at Universitas Gunadarma (3.75 GPA), with interests spanning IT support, information systems, data analytics, business and digital transformation, and UI/UX. My technical projects run on Python, Google Colab, Weka, SQL, UML, and Figma — from UMKM ordering systems to an IT troubleshooting knowledge base. Outside coursework, I've handled people coordination and event operations in campus organizations, and completed IBM SkillsBuild coursework on data classification plus Dicoding's intro to AI.",
  location: "Jakarta, Indonesia",
  email: "alfifauzinur@gmail.com",
  // File CV ada di folder public/
  cvUrl: "/CV_Alfi.pdf",
  portrait: {
    base: "/profil-alfi.jpg",
    // Foto alter-ego yang muncul mengikuti kursor. Default memakai foto yang sama
    // dengan treatment duotone biru; ganti dengan gambar lain bila mau.
    alter: "/profil-alfi.jpg",
    altBase: "Alfi Fauzi on a mountain viewpoint",
    altAlter: "Alfi Fauzi — creative alter ego",
  },
  socials: [
    {
      label: "Gmail",
      handle: "alfifauzinur@gmail.com",
      href: "mailto:alfifauzinur@gmail.com",
      icon: "gmail" as const,
    },
    {
      label: "Instagram",
      handle: "@alfifauzi__",
      href: "https://instagram.com/alfifauzi__",
      icon: "instagram" as const,
    },
    {
      label: "LinkedIn",
      handle: "Alfi Fauzi",
      href: "https://linkedin.com/in/alfi-fauzi-00170b264",
      icon: "linkedin" as const,
    },
    {
      label: "GitHub",
      handle: "@buleyyy",
      href: "https://github.com/buleyyy",
      icon: "github" as const,
    },
  ],
  organizations: [
    {
      slug: "bem-fikti",
      name: "BEM FIKTI Gunadarma",
      position: "PSDM Staff (Human Resource Development)",
      period: "December 2024 — December 2025",
      focus: "People Management, Internal Problem Solving & Organizational Development",
      description:
        "Contributed to the Human Resource Development department of BEM FIKTI Gunadarma, focusing on internal organizational problem-solving and human resource management to support team effectiveness and organizational development.",
      responsibilities: [
        "Addressed internal organizational issues through communication, coordination, and problem-solving.",
        "Supported human resource management and internal team coordination.",
        "Helped identify and address challenges affecting member engagement and team effectiveness.",
        "Contributed to maintaining a collaborative and productive organizational environment.",
        "Supported internal processes to strengthen team dynamics and organizational performance.",
      ],
      impact: [
        "Internal Problem Solving",
        "Human Resource Management",
        "Organizational Development",
      ],
      documentationUrl: "",
      links: [
        {
          kind: "reference",
          label: "Instagram @ug_bemfikti",
          href: "https://www.instagram.com/ug_bemfikti",
        },
      ],
      photos: [
        "/organizations/StaffBEMFIKTI.JPG",
        "/organizations/VolunAcaraFiktiSpace.jpg",
        "/organizations/BEMFiktiRapat.jpeg",
      ],
      thumbnail: { from: "#33467E", to: "#0B0F17", monogram: "BEM" },
      images: {
        cover: "/organizations/StaffBEMFIKTI.JPG",
        // cover: "/assets/organizations/bem-fikti/cover.jpg",
        gallery: [],
      },
    },
    {
      slug: "olimpiade-gunadarma",
      name: "Olimpiade Gunadarma",
      position: "Head of Operations & Field Coordinator",
      period: "March 2025 — September 2025",
      focus: "Event Operations, Team Leadership & On-site Coordination",
      description:
        "Led the operational preparation and execution of a university-level olympiad, overseeing 4 operational divisions with approximately 150 staff members. Also appointed as Field Coordinator, responsible for managing on-site operations and ensuring the event ran smoothly from the opening day through its final day.",
      responsibilities: [
        "Led and coordinated 4 divisions under the Operations Department, overseeing approximately 150 staff members.",
        "Managed pre-event operational preparations to ensure organizational and logistical readiness.",
        "Coordinated operational requirements and aligned responsibilities across divisions before the event.",
        "Appointed as Field Coordinator to oversee on-site activities and coordinate event execution throughout all event days.",
        "Monitored operational progress, managed field coordination, and addressed execution challenges to maintain smooth event operations.",
        "Ensured coordination between operational teams throughout the event, from opening day to closing day.",
      ], 
      impact: [
        "4 Operational Divisions",
        "150 Staff Members",
        "End-to-End Event Execution",
      ], 
      links: [
        {
          kind: "reference",
          label: "Instagram @olimpiade.ug",
          href: "https://www.instagram.com/olimpiade.ug",
        },
        {
          kind: "reference",
          label: "View Certificate",
          href: "/assets/organizations/olimpiade-gunadarma/certified_olim_gunadarma.png",
        },
      ],
      photos: [
        "/organizations/OlimpiadeGunadarma.JPG",
        "/organizations/OlimpiadeGunadarmaRapat.JPG",
        "/organizations/OlimpiadeGunadarma3.jpg",
      ],
      thumbnail: { from: "#2563EB", to: "#0B0F17", monogram: "OG" },
      images: {
        cover: "/organizations/OlimpiadeGunadarma.JPG",
        // cover: "/assets/organizations/olimpiade-gunadarma/cover.jpg",
        gallery: [],
      },
    },
    {
      slug: "cyberspace-2024",
      name: "Cyberspace 2024",
      position: "Project Manager / Event Chairperson (Ketua Pelaksana)",
      period: "October 2024 - November 2024",
      focus: "Event Leadership, Project Management & Team Coordination",
      description:
        "Led the organizing committee of Cyberspace 2024, overseeing a team of approximately 45 members across 6 divisions. Responsible for coordinating the committee and ensuring the event's planning and execution stayed aligned with its objectives.",
      responsibilities: [
        "Led and coordinated approximately 45 committee members across 6 divisions.",
        "Oversaw cross-divisional coordination and delegated responsibilities to ensure effective collaboration.",
        "Monitored project progress and coordinated task execution across divisions.",
        "Facilitated communication and decision-making throughout the event preparation.",
        "Supervised overall event execution to ensure alignment with the established plans.",
      ],
      impact: [
        "6 Divisions Coordinated",
        "45 Committee Members",
        "End-to-End Event Leadership",
      ],
      documentationUrl: "",
      links: [
        {
          kind: "reference",
          label: "Instagram @cs.salemba",
          href: "https://www.instagram.com/cs.salemba",
        },
      ],
      photos: [
        "/organizations/KetuaEventCyberSpace.JPG",
        "/organizations/CyberSpace2.jpg",
        "/organizations/CyberSpace3_260821_1.jpg",
      ],
      thumbnail: { from: "#943700", to: "#2B1206", monogram: "CS" },
      images: {
        cover: "/organizations/KetuaEventCyberSpace.JPG",
        // cover: "/assets/organizations/cyberspace-2024/cover.jpg",
        gallery: [],
      },
    },
  ] satisfies Organization[],
  folders: [
    {
      key: "projects" as FolderKey,
      title: "Projects",
      description: "Working systems, brand work, and personal case projects.",
      accent: "#2563EB",
    },
    {
      key: "coursework" as FolderKey,
      title: "Coursework",
      description: "Practicum work across data, systems, and design.",
      accent: "#B4C5FF",
    },
    {
      key: "certificates" as FolderKey,
      title: "Certificates",
      description: "Coursework and learning that is documented.",
      accent: "#943700",
    },
    {
      key: "organizations" as FolderKey,
      title: "Organizations",
      description: "Leadership roles, committee work, and people coordination.",
      accent: "#8D90A0",
    },
  ],
  projects: [
    /* ------------------------- 1. RENTAL MANAGEMENT ------------------------- */
    {
      slug: "rental-management-system",
      title: "Rental Management System",
      category: "projects",
      status: "In Progress",
      role: "Backend Developer",
      focus: "Backend Development",
      description:
        "A rental management system designed to support rental business operations and administrative processes — covering rental records, item availability, and the day-to-day paperwork behind them.",
      tags: ["Backend", "Database", "Business Logic", "System Integration"],
      thumbnail: { from: "#1D4ED8", to: "#0B1220", monogram: "RM" },
      images: {
        cover: undefined,
        // cover: "/assets/projects/rental-management/cover.jpg",
        gallery: [],
      },
      detail: {
        objectives: [
          "Support rental business operations and administrative processes in one system.",
          "Keep rental records and item availability consistent instead of relying on manual paperwork.",
        ],
        responsibilities: [
          "Backend development for rental business and administrative flows.",
          "Database implementation and data modelling.",
          "Business logic for rental operations.",
          "System integration between the backend and the application front end.",
        ],
        note:
          "Technology stack and outcomes will be added once they are finalised.",
      },
    },

    /* ----------------------------- 2. FORWARD COFFEE ----------------------------- */
    {
      slug: "forward-coffee",
      title: "Forward Coffee",
      category: "projects",
      status: "In Progress",
      role: "Brand & Digital Product",
      focus: "Brand & Digital Product Development",
      description:
        "A coffee brand built from the ground up — identity, digital direction, and a website that carries both. Tagline: \u201cGood Things Ahead.\u201d",
      tags: ["Brand Identity", "UI/UX", "Web Development", "Content"],
      thumbnail: { from: "#6B4F3A", to: "#151F14", monogram: "FC" },
      images: {
        cover: "/assets/projects/forward-coffee/cover.png",
        gallery: [
          "/assets/projects/forward-coffee/01-about.png",
          "/assets/projects/forward-coffee/02-menu.png",
          "/assets/projects/forward-coffee/03-preorder.png",
          "/assets/projects/forward-coffee/04-values.png",
          "/assets/projects/forward-coffee/05-journal.png",
          "/assets/projects/forward-coffee/06-community.png",
        ],
      },
      links: [{ kind: "demo", href: "https://forwardcoffee.netlify.app/" }],
      detail: {
        problem:
          "A new coffee brand needs more than a logo: a consistent identity, a clear voice, and a digital home that presents the product with quiet confidence.",
        objectives: [
          "Define a calm, premium-minimalist brand direction.",
          "Design the UI/UX for the brand's digital presence.",
          "Build the website that presents the brand and its products.",
        ],
        contributions: [
          "Brand identity and digital product direction.",
          "UI/UX design.",
          "Website development.",
          "Product and content presentation.",
        ],
        brand: {
          tagline: "Good Things Ahead.",
          supportingTagline: "Move Forward, One Sip at a Time.",
          visualDirection:
            "Premium minimalist — cream, beige and brown, with a forest green accent (#151F14).",
          personality: "Calm, classy, and quiet confidence.",
        },
        note: "Currently in progress.",
      },
    },

    /* -------------------------- 3. SOPINSYA -------------------------- */
    {
      slug: "sopinsya-education-center",
      title: "Sopinsya Education Center",
      category: "projects",
      status: "In Progress",
      role: "Programmer — Backend Workflow",
      focus: "Backend Development",
      client: "PT Synergy Solusi Utama",
      team: "Kelompok 1 — 4KA23 (Capstone Project)",
      description:
        "A training and audit management platform for ISO 37001 / Sistem Manajemen Anti Penyuapan (SMAP) learning and audit workflows.",
      tags: ["Express.js", "TypeScript", "Prisma ORM", "MySQL", "EJS"],
      thumbnail: { from: "#26406F", to: "#0B0F17", monogram: "SE" },
      images: {
        cover: "/assets/projects/sopinsya/cover.png",
        gallery: [
          "/assets/projects/sopinsya/01-tentang-kami.png",
          "/assets/projects/sopinsya/02-detail-program.png",
          "/assets/projects/sopinsya/03-studi-kasus.png",
          "/assets/projects/sopinsya/04-dashboard-audit.png",
          "/assets/projects/sopinsya/05-dashboard-admin.png",
        ],
      },
      detail: {
        problem:
          "SMAP (ISO 37001 anti-bribery management) training and audits need a structured place to manage participants, auditors, checklists, and findings — not scattered documents.",
        objectives: [
          "Support ISO 37001 / SMAP learning and audit workflows in one platform.",
          "Give each role — participant, auditor, admin — the workflow it needs.",
        ],
        responsibilities: [
          "Authentication and role-based access.",
          "Participant, Auditor, and Admin workflows.",
          "Audit checklist and findings workflows.",
          "Database integration and backend application logic.",
        ],
        process: [
          "Backend: Express.js + TypeScript.",
          "Data layer: Prisma ORM on MySQL.",
          "Server-rendered views: EJS.",
        ],
        note:
          "This is a team capstone project (Kelompok 1 — 4KA23) for PT Synergy Solusi Utama. The work listed above is my individual backend contribution; the application as a whole was built by the team.",
      },
    },

    /* ----------------------------- 4. ALI NURSERY ----------------------------- */
    {
      slug: "ali-nursery",
      title: "Ali Nursery",
      category: "projects",
      status: "Completed",
      year: "2025",
      description:
        "Digital ordering and inventory system for a plant nursery — replaced manual stock tracking with real-time order and inventory confirmation.",
      tags: ["React", "Node.js", "Express", "MySQL"],
      thumbnail: { from: "#2563EB", to: "#0B0F17", monogram: "AN" },
      images: {
        cover: "/assets/projects/ali-nursery/cover.png",
        gallery: [
          "/projects/ali/HomePage.png",
          "/projects/ali/LoginPage.png",
          "/projects/ali/ProductPage.png",
          "/projects/ali/CheckoutPage.png",
          "/projects/ali/OrderTrackingPage.png",
          "/projects/ali/AdminManageOrders.png",
          "/projects/ali/DashboardAdminPage.png",
          "/projects/ali/SalesReportAdmin.png",
        ],
      },
      detail: {
        problem:
          "The nursery tracked stock manually, which made it hard to confirm orders and inventory in real time.",
        objectives: [
          "Digitise ordering and stock records.",
          "Show real-time order and inventory status.",
        ],
        process: [
          "React front end for the ordering interface.",
          "Node.js + Express API.",
          "MySQL database for orders and inventory.",
        ],
        outcomes: [
          "Manual stock tracking replaced with real-time order and inventory confirmation.",
        ],
      },
    },

    /* ------------------- 5. IT TROUBLESHOOTING HANDBOOK ------------------- */
    {
      slug: "it-troubleshooting-handbook",
      title: "IT Troubleshooting Handbook",
      category: "projects",
      status: "Completed",
      year: "2025",
      description:
        "A structured Notion knowledge base covering the network, software, device, and OS problems that come up most in IT support.",
      tags: ["Notion", "IT Support", "Documentation"],
      thumbnail: { from: "#0F766E", to: "#080B12", monogram: "IT" },
      images: {
        cover: undefined,
        // cover: "/assets/projects/it-troubleshooting-handbook/cover.jpg",
        gallery: [],
      },
      links: [
        {
          kind: "reference",
          label: "Open the Notion handbook",
          href: "https://assorted-tuberose-654.notion.site/IT-Troubleshooting-Handbook-376fe7e57267814fa319dd23264b41e7",
        },
      ],
      detail: {
        objectives: [
          "Cover the network, software, device, and OS problems that come up most in IT support.",
          "Make fixes easy to look up in one structured place.",
        ],
        process: ["Organised as a Notion knowledge base by problem type."],
      },
    },

    /* --------------------- 7. COLLEGE PRACTICUM PROJECTS --------------------- */
    {
      slug: "college-practicum-projects",
      title: "College Practicum Projects",
      category: "coursework",
      status: "Completed",
      year: "2025",
      description:
        "Six graded lab courses collected in one place — showing how data mining, visualization, modeling, and interface design connect.",
      tags: ["Python", "Weka", "Power BI", "StarUML", "Prolog", "Figma"],
      thumbnail: { from: "#33467E", to: "#080B12", monogram: "CP" },
      images: {
        cover: "/assets/projects/college-practicum-projects/cover.jpg",
        gallery: [],
      },
      links: [
        {
          kind: "docs",
          label: "Praktikum Reports (Google Drive)",
          href: "https://drive.google.com/drive/folders/1hs-tuSyRrMLKtlDhWJ_gYWeDXM5_x8zS?usp=sharing",
        },
      ],
      detail: {
        process: [
          "Six graded practicum courses collected into one portfolio entry.",
        ],
      },
    },

    /* ------------------ 8. DATA MINING & BUSINESS INTELLIGENCE ------------------ */
    {
      slug: "data-mining-business-intelligence",
      title: "Data Mining & Business Intelligence",
      category: "coursework",
      status: "Completed",
      year: "2025",
      description:
        "Clustering, preprocessing, and dashboard work from the Data Mining, Data Science, and Business Intelligence practicums.",
      tags: ["Python", "Weka", "Power BI"],
      thumbnail: { from: "#0EA5E9", to: "#0B0F17", monogram: "DM" },
      images: {
        cover: undefined,
        // cover: "/assets/projects/data-mining-business-intelligence/cover.jpg",
        gallery: [],
      },
      links: [
        {
          kind: "docs",
          label: "Praktikum Reports (Google Drive)",
          href: "https://drive.google.com/drive/folders/1hs-tuSyRrMLKtlDhWJ_gYWeDXM5_x8zS?usp=sharing",
        },
      ],
      detail: {
        objectives: [
          "Practise clustering and preprocessing on real datasets.",
          "Turn the results into a readable dashboard.",
        ],
        process: ["Preprocessing and clustering in Weka and Python.", "Dashboard built in Power BI."],
      },
    },

    /* ------------------ 9. SYSTEM ANALYSIS & DATABASE DESIGN ------------------ */
    {
      slug: "system-analysis-database-design",
      title: "System Analysis & Database Design",
      category: "coursework",
      status: "Completed",
      year: "2024",
      description:
        "UML modeling and relational database design from the Systems Analysis and Database Systems courses.",
      tags: ["UML", "StarUML", "SQL"],
      thumbnail: { from: "#495C95", to: "#182D63", monogram: "SA" },
      images: {
        cover: undefined,
        // cover: "/assets/projects/system-analysis-database-design/cover.jpg",
        gallery: [],
      },
      links: [
        {
          kind: "docs",
          label: "Praktikum Reports (Google Drive)",
          href: "https://drive.google.com/drive/folders/1hs-tuSyRrMLKtlDhWJ_gYWeDXM5_x8zS?usp=sharing",
        },
      ],
      detail: {
        objectives: [
          "Model a system with UML before building it.",
          "Design a relational schema for the same case.",
        ],
        process: ["UML diagrams in StarUML.", "Relational design and SQL implementation."],
      },
    },

    /* ----------------------- 10. HCI PROTOTYPE ----------------------- */
    {
      slug: "hci-prototype",
      title: "Human–Computer Interaction Prototype",
      category: "coursework",
      status: "Completed",
      year: "2025",
      description:
        "Interface prototype and usability review for the HCI course, designed and presented in Figma.",
      tags: ["Figma", "Prototype", "Usability"],
      thumbnail: { from: "#7C3AED", to: "#1E1B4B", monogram: "HC" },
      images: {
        cover: undefined,
        // cover: "/assets/projects/hci-prototype/cover.jpg",
        gallery: [],
      },
      links: [
        {
          kind: "docs",
          label: "Praktikum Reports (Google Drive)",
          href: "https://drive.google.com/drive/folders/1hs-tuSyRrMLKtlDhWJ_gYWeDXM5_x8zS?usp=sharing",
        },
      ],
      detail: {
        objectives: [
          "Design an interface prototype for the HCI course.",
          "Review it for usability and present the result.",
        ],
        process: ["Interface design and clickable prototype in Figma."],
      },
    },

    /* ---------------------- 11. IBM SKILLSBUILD ---------------------- */
    {
      slug: "ibm-skillsbuild-data-classification",
      title: "IBM SkillsBuild — Data Classification",
      category: "certificates",
      status: "Completed",
      year: "2025",
      description:
        "Short coursework on data classification and summarization, completed through IBM SkillsBuild.",
      tags: ["IBM SkillsBuild", "Data"],
      thumbnail: { from: "#943700", to: "#2B1206", monogram: "IB" },
      images: {
        cover: undefined,
        // cover: "/assets/projects/ibm-skillsbuild/cover.jpg",
        gallery: [],
      },
      links: [
        {
          kind: "reference",
          label: "View Certificate (PDF)",
          href: "/assets/projects/ibm-skillsbuild/data%20classification%20and%20summarication%20using%20IBM%20Granite.pdf",
        },
      ],
      detail: {
        objectives: [
          "Cover the basics of data classification and summarization.",
        ],
      },
    },

    /* ------------------------- 12. DICODING AI ------------------------- */
    {
      slug: "dicoding-intro-to-ai",
      title: "Dicoding — Intro to AI",
      category: "certificates",
      status: "Completed",
      year: "2025",
      description:
        "Foundational course on artificial intelligence concepts and how they are applied in practice.",
      tags: ["Dicoding", "AI"],
      thumbnail: { from: "#B45309", to: "#0B0F17", monogram: "AI" },
      images: {
        cover: undefined,
        // cover: "/assets/projects/dicoding-ai/cover.jpg",
        gallery: [],
      },
      links: [
        {
          kind: "reference",
          label: "View Certificate (PDF)",
          href: "/assets/projects/dicoding-ai/sertifikat_course_belajarAI_653_5119109_131125213743.pdf",
        },
      ],
      detail: {
        objectives: [
          "Understand core artificial intelligence concepts.",
          "See how those concepts are applied in practice.",
        ],
      },
    },

    /* ---------------- 13. GUNADARMA DATABASE SYSTEMS ---------------- */
    {
      slug: "gunadarma-database-systems-training",
      title: "Universitas Gunadarma — Fundamentals of Database Systems",
      category: "certificates",
      status: "Completed",
      year: "2026",
      description:
        "Certificate of Training (No. 228796) on database fundamentals, held 21–26 September 2026 by Universitas Gunadarma.",
      tags: ["Universitas Gunadarma", "Database", "SQL"],
      thumbnail: { from: "#4C1D95", to: "#1E1B4B", monogram: "DB" },
      images: {
        cover: undefined,
        // cover: "/assets/projects/gunadarma-database-systems/cover.jpg",
        gallery: [],
      },
      links: [
        {
          kind: "reference",
          label: "View Certificate (PDF)",
          href: "/assets/projects/gunadarma-database-systems/sertifikat_dasar_sistem_basisdata_228796.pdf",
        },
      ],
      detail: {
        objectives: [
          "Model data conceptually.",
          "Design a database and the relational data model.",
          "Use basic SQL commands.",
        ],
      },
    },

    /* ------------- 14. GUNADARMA JAVASCRIPT FUNDAMENTAL ------------- */
    {
      slug: "gunadarma-javascript-fundamentals",
      title: "Universitas Gunadarma — JavaScript Programming Language Fundamental",
      category: "certificates",
      status: "Completed",
      year: "2026",
      description:
        "Certificate of Training (No. 573880) on JavaScript fundamentals, held 30 October 2026 by Universitas Gunadarma.",
      tags: ["Universitas Gunadarma", "JavaScript", "Programming"],
      thumbnail: { from: "#B45309", to: "#0B0F17", monogram: "JS" },
      images: {
        cover: undefined,
        // cover: "/assets/projects/gunadarma-javascript/cover.jpg",
        gallery: [],
      },
      links: [
        {
          kind: "reference",
          label: "View Certificate (PDF)",
          href: "/assets/projects/gunadarma-javascript/sertifikat_javascript_fundamental_573880.pdf",
        },
      ],
      detail: {
        objectives: [
          "Understand JavaScript basics: variables, data types, operators, arrays and loops.",
          "Apply object-oriented programming in JavaScript: objects, properties and methods.",
        ],
      },
    },
  ] satisfies ProjectItem[],
};

export const folderItems = (folder: FolderKey): FolderThumb[] => {
  if (folder === "organizations") {
    return site.organizations.map((organization) => ({
      title: organization.name,
      thumbnail: organization.thumbnail,
      image: organization.images.cover,
    }));
  }

  return site.projects
    .filter((project) => project.category === folder)
    .map((project) => ({
      title: project.title,
      thumbnail: project.thumbnail,
      image: project.images.cover,
    }));
};

export const portfolioEntries = (filter: FilterKey): PortfolioEntry[] => {
  const projectEntries: PortfolioEntry[] = site.projects
    .filter((project) => filter === "all" || project.category === filter)
    .map((project) => ({ kind: "project", slug: project.slug, project }));

  const organizationEntries: PortfolioEntry[] =
    filter === "all" || filter === "organizations"
      ? site.organizations.map((organization) => ({
          kind: "organization",
          slug: organization.slug,
          organization,
        }))
      : [];

  return [...projectEntries, ...organizationEntries].sort(
    (a, b) =>
      FILTER_ORDER.indexOf(a.kind === "project" ? a.project.category : "organizations") -
      FILTER_ORDER.indexOf(b.kind === "project" ? b.project.category : "organizations"),
  );
};

export const filterCount = (filter: FilterKey): number =>
  filter === "all"
    ? site.projects.length + site.organizations.length
    : filter === "organizations"
      ? site.organizations.length
      : site.projects.filter((project) => project.category === filter).length;
