// ==========================================================
// SITE CONTENT — single source of truth for copy & data.
// Only real, verifiable information lives here. No invented
// metrics, clients, or testimonials.
// ==========================================================

export const nav = {
  links: [
    { href: "#work", label: "Work" },
    { href: "#services", label: "Services" },
    { href: "#about", label: "About" },
  ],
  cta: { label: "Let's Work Together", href: "#contact" },
};

export const hero = {
  eyebrow: "Final-year Information Systems student",
  headline: "BUILDING SYSTEMS, SOLVING PROBLEMS.",
  headlineAccent: "MAKING WORK FLOW.",
  sub: "Information Systems student building practical web applications with a focus on automation, usability, and real world impact.",
  ctaPrimary: { label: "View My Work", href: "#work" },
  ctaSecondary: { label: "Let's Work Together", href: "#contact" },
  credibility: "Information Systems Student @ Universitas Gunadarma",
};

export type ProjectKind = "system" | "data" | "brand";

export interface Project {
  slug: string;
  index: string;
  kind: ProjectKind;
  name: string;
  tagline: string;
  problem: string;
  solutionSolution: string;
  system: string[];
  features: string[];
  stack: string[];
  outcome: string;
  role: string;
  image?: string;
  reportsLink?: string;
  status?: string;
  imagePosition?: string;
}

export const projects: Project[] = [
  {
    slug: "ali-nursery",
    index: "01",
    kind: "system",
    status: "Live in production",
    name: "Ali Nursery",
    tagline: "Digital Ordering & Inventory System",
    image: "/projects/ali/LoginPage.png",
    problem:
      "Orders and stock were being tracked manually, with no way to confirm in real time whether what customers ordered actually matched what was in inventory.",
    solutionSolution:
      "A full-stack platform that connects ordering, inventory, and admin operations into one system — so what's sold always matches what's in stock.",
    system: [
      "Customer-facing storefront with authenticated accounts",
      "Real-time inventory validation on checkout",
      "Order lifecycle tracking from placement to fulfillment",
      "Admin dashboard for products, orders, and payment verification",
      "Exportable sales reporting for business review",
    ],
    features: [
      "JWT-based customer authentication (register, login, password reset)",
      "Real-time stock validation to prevent overselling",
      "Order tracking with status updates",
      "Admin workflow for payment verification and fulfillment",
      "Multi-sheet sales report export",
    ],
    stack: ["React", "Node.js", "Express", "MySQL"],
    role: "Designed and built end-to-end — architecture, database, API, frontend, and deployment.",
    outcome:
      "Live in production on Vercel and Railway. Orders and stock are now tracked in one place instead of by hand.",
  },
  {
    slug: "college-practicum",
    index: "02",
    kind: "data",
    status: "Coursework · 6 courses",
    image: "/CoverPraktikum.jpeg",
    imagePosition: "50% 62%",
    name: "College Practicum Projects",
    tagline: "Applied Coursework — Data, Modeling & Interface Design",
    problem:
      "Lab work from six courses, each assignment graded and filed away separately. Collected here to show how data mining, visualization, modeling, and interface design connect.",
    solutionSolution:
      "A collection of hands-on lab work across six courses, applying data mining, data visualization, systems modeling, and interface design to real datasets and case scenarios.",
    system: [
      "Clustering and classification on real datasets using Weka",
      "Data cleaning, aggregation, and visualization in Python and Power BI",
      "System modeling and UML diagramming with StarUML",
      "Rule-based knowledge representation using Prolog",
      "Interface prototyping and usability principles in Figma",
    ],
    features: [
      "K-Means clustering and data mining workflows (Weka)",
      "Exploratory data analysis and visualization (Python, Matplotlib, Seaborn)",
      "Dataset appending and BI reporting (Power BI)",
      "UML modeling for system design (StarUML)",
      "Knowledge-based rule systems (Prolog)",
      "UI prototyping fundamentals (Figma)",
    ],
    stack: ["Python", "Weka", "Power BI", "StarUML", "Prolog", "Figma"],
    role: "Completed independently as part of Information Systems coursework — from problem framing to final report for each module.",
    outcome:
      "A working grasp of the full data-to-system pipeline — from raw datasets to models, diagrams, and interfaces — built through six semesters of applied lab work.",
    reportsLink: "https://drive.google.com/drive/folders/1hs-tuSyRrMLKtlDhWJ_gYWeDXM5_x8zS?usp=sharing",
  },
];

export const capabilities = [
  {
    title: "Web Development",
    desc: "Full-stack apps built end to end: React frontends, Node/Express APIs, MySQL databases.",
    icon: "code",
  },
  {
    title: "Digital Systems",
    desc: "Ordering flows, inventory checks, and admin dashboards — the kind of tool that replaces manual tracking.",
    icon: "layers",
  },
  {
    title: "Data & Analytics",
    desc: "Cleaning, clustering, and visualizing data with Python, Weka, and Power BI.",
    icon: "chart",
  },
  {
    title: "Digital Experience",
    desc: "Interface prototyping in Figma, with usability in mind.",
    icon: "figma",
  },
];

export const aboutStory = {
  progression: [
    "Information Systems",
    "Web Development",
    "Data & Analytics",
    "Digital Products",
  ],
  paragraphs: [
    "I'm a final-year Information Systems student at Universitas Gunadarma (3.75 GPA), with interests spanning IT Support, Information Systems, Data Analytics, Business/Digital Transformation, and UI/UX. My technical projects run on Python, Google Colab, Weka, SQL, UML, and Figma — and from that came things like UMKM ordering systems, e-wallet spending analytics, and an IT troubleshooting knowledge base.",
    "Outside coursework, I've also spent time in campus organizations handling people coordination and event operations — Staff PSDM at BEM FIKTI and Head of Operations for Gunadarma Olympiad Committee. I've also completed IBM SkillsBuild coursework on data classification and summarization, and Dicoding's intro to AI.",
    "I'm in my final year now, still learning, and looking for a place — an agency, a company's dev or IT team, an internship — where I can keep building and grow from there.",
  ],
};

export const education = {
  school: "Universitas Gunadarma",
  degree: "S1 Sistem Informasi",
  gpa: "3.75 / 4.00",
  courses: [
    "Sistem Basis Data",
    "Analisis & Perancangan Sistem",
    "Data Mining",
    "Sains Data",
    "Business Intelligence",
    "Interaksi Manusia & Komputer",
    "Jaringan Komputer",
  ],
};

export const organizations = [
  {
    role: "Staff PSDM (Pengembangan Sumber Daya Manusia)",
    org: "BEM FIKTI Universitas Gunadarma",
    social: { handle: "@ug_bemfikti", href: "https://www.instagram.com/ug_bemfikti" },
    period: "December 2024 — December 2025",
    points: [
      "Supported student development programs through activity coordination, internal communication, and program execution.",
      "Helped plan and evaluate activities to improve member engagement and team coordination.",
    ],
    photos: ["/organizations/StaffBEMFIKTI.JPG", "/organizations/VolunAcaraFiktiSpace.jpg", "/organizations/BEMFiktiRapat.jpeg"],
  },
  {
    role: "Head of Operations",
    org: "Gunadarma Olympiad Committee",
    social: { handle: "@olimpiade.ug", href: "https://www.instagram.com/olimpiade.ug" },
    period: "April 2025 — August 2025",
    points: [
      "Led operational coordination, making sure technical and non-technical needs ran according to plan.",
      "Organized workflows, task delegation, and cross-team communication from preparation through execution.",
    ],
    photos: ["/organizations/OlimpiadeGunadarma.JPG", "/organizations/OlimpiadeGunadarmaRapat.JPG", "/organizations/OlimpiadeGunadarma3.jpg"],
  },
  {
    role: "Chairperson",
    org: "Cyber Space 2024",
    social: { handle: "@cs.salemba", href: "https://www.instagram.com/cs.salemba" },
    period: "September 2024 - October 2024",
    points: [
      "Led an independent, region-wide annual campus event as chairperson, overseeing planning and execution.",
      "Coordinated cross-functional teams and external stakeholders to deliver the event end-to-end.",
    ],
    photos: ["/organizations/KetuaEventCyberSpace.JPG", "/organizations/CyberSpace2.jpg", "/organizations/CyberSpace3_260821_1.jpg"],
  },
];

export const otherProjects = [
  {
    title: "IT Troubleshooting Handbook",
    tagline: "Personal IT Support Case Project — built in Notion",
    desc: "A structured troubleshooting knowledge base covering network, software, device, and OS issues — organized from the problems that come up constantly to the rarer ones that matter most when they do.",
    link: "https://assorted-tuberose-654.notion.site/IT-Troubleshooting-Handbook-376fe7e57267814fa319dd23264b41e7",
    categories: [
      {
        label: "Most Common",
        items: [
          "No internet / intermittent Wi-Fi connection",
          "Slow PC or laptop performance",
          "Application not responding or crashing",
          "Printer not detected or failing to print",
        ],
      },
      {
        label: "Frequent",
        items: [
          "Software installation or update failures",
          "Storage running low / disk cleanup needed",
          "Peripheral device not recognized (USB, external drive, headset)",
          "Login or account access issues",
        ],
      },
      {
        label: "Occasional but Disruptive",
        items: [
          "Blue Screen of Error (BSOD) / unexpected system crash",
          "Driver conflicts after Windows update",
          "Overheating and thermal shutdown",
          "File corruption or unexpected data loss",
        ],
      },
      {
        label: "Rare but Critical",
        items: [
          "Suspected malware or ransomware activity",
          "Boot failure / OS won't start",
          "Hardware failure requiring escalation (disk, RAM, motherboard)",
        ],
      },
    ],
  },
];

export const process = [
  {
    index: "01",
    title: "Discover",
    desc: "Understand the business, who uses the system, and what it replaces.",
  },
  {
    index: "02",
    title: "Plan",
    desc: "Define scope, user flow, and data model before writing code.",
  },
  {
    index: "03",
    title: "Build",
    desc: "Frontend, API, and database built together, with working versions shared along the way.",
  },
  {
    index: "04",
    title: "Refine",
    desc: "Test with real use cases, fix what breaks, tidy the interface.",
  },
  {
    index: "05",
    title: "Deliver",
    desc: "Deploy, hand over, and document so it can be maintained.",
  },
];

export const whoIWorkWith = {
  eyebrow: "Where I Fit",
  title: "A good fit if you're...",
  items: [
    {
      title: "A company or agency hiring for an internship or entry-level dev role",
      desc: "I've built across the stack — React, Express, MySQL — and I'm still learning on every project.",
    },
    {
      title: "A small business or founder going digital",
      desc: "You have a manual process — orders, stock, reports — and want a working web tool for it.",
    },
    {
      title: "Someone with data but no easy way to read it",
      desc: "Raw data in spreadsheets or databases, no clear view of it. I can build dashboards and reports in Python or Power BI.",
    },
  ],
};

export const trust = [
  { label: "GPA", value: "3.75 / 4.00" },
  { label: "GitHub", value: "@buleyyy", href: "https://github.com/buleyyy" },
  { label: "Institution", value: "Information Systems, Universitas Gunadarma" },
];

export const finalCta = {
  headline: "Looking for someone to build with, or bring onto the team?",
  sub: "Open to internships, entry-level roles, and freelance projects. Tell me what you need.",
  cta: { label: "Let's Talk", href: "https://instagram.com/alfifauzi__" },
};

export const contact = {
  email: "alfifauzinur@gmail.com",
  social: [
    { label: "GitHub", handle: "buleyyy", href: "https://github.com/buleyyy" },
    {
      label: "LinkedIn",
      handle: "Alfi Fauzi",
      href: "https://linkedin.com/in/alfi-fauzi-00170b264",
    },
    {
      label: "Instagram",
      handle: "@alfifauzi__",
      href: "https://instagram.com/alfifauzi__",
    },
  ],
};

export const footer = {
  name: "Alfi Fauzi",
  positioning: "Information Systems student — full-stack development, digital systems & data.",
};
