export const profile = {
  name: "Jemkirk L. Utana",
  title: "Full-Stack Web Developer | Graphic Designer",
  tagline: "I build practical web systems across frontend, backend, databases, and deployment.",
  location: "Philippines",
  email: "jemkirku0907@gmail.com",
  github: "jemkirku0907",
  linkedin: "https://www.linkedin.com/in/jemkirk-utana-825892420",
  resume: "/resume/Jemkirk-Utana-CV.pdf"
};

export const services = [
  {
    title: "Full-Stack Web Apps",
    description: "End-to-end production websites and SaaS platforms with Next.js, React, PostgreSQL, and Vercel."
  },
  {
    title: "Dashboards & Auth",
    description: "Multi-role portals, booking flows, OTP verification, and database-backed CRUD admin systems."
  },
  {
    title: "AI & Web3 Prototypes",
    description: "Practical Gemini/Anthropic AI tools, RAG search, and smart-contract integrations on EVM chains."
  },
  {
    title: "UI & Graphic Design",
    description: "Clean responsive interfaces, layouts, and branding backed by TESDA NC III certification."
  }
];

export const projects = [
  {
    name: "Marajo Group",
    description:
      "Real estate company website migrated from PHP/MySQL/XAMPP to Next.js, Supabase, and Vercel, with listings, booking flows, an admin dashboard, and third-party integrations.",
    stack: ["Next.js", "Supabase", "Tailwind CSS", "Vercel"],
    href: "",
    image: "/projects/marajo-group-preview.png",
    status: "Preview Only",
    role: "Full-Stack Web Developer Intern",
    problem: "Legacy PHP/XAMPP setup made deployments slow and property/booking updates manual.",
    highlights: [
      "Migrated frontend and database workflows to Next.js, Supabase, and PostgreSQL",
      "Built responsive property listings, booking flows, and admin dashboard updates",
      "Handled production deployment checks and third-party integrations on Vercel"
    ]
  },
  {
    name: "eLhui: Pawn to Ipon",
    description:
      "Financial inclusion web app (“Sangla na Walang Pinsala”) built for the Cebuana Lhuillier Hackathon in partnership with AWS, winning 3rd Place. Helps everyday Filipinos turn pawn transactions into structured savings (ipon) with guided account creation, branch locator, customer app flows, and staff tools.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "AWS", "Vercel"],
    href: "https://ecebuana-lhui.vercel.app/",
    image: "/projects/ecebuana-preview.png",
    status: "Hackathon 3rd Place",
    role: "Full-Stack Developer (Cebuana Lhuillier × AWS Hackathon)",
    problem: "Many pawnshop customers cycle through short-term loans without a clear, guided path toward building lasting savings.",
    highlights: [
      "Won 3rd Place at the Cebuana Lhuillier Hackathon in partnership with AWS",
      "Built the Taglish-first “Pawn to Ipon” mobile-friendly onboarding, customer app experience, and branch locator",
      "Designed separate customer and staff workflows tailored for practical microfinance adoption"
    ]
  },
  {
    name: "TAGA-asK AI",
    description:
      "AI-powered verified campus knowledge companion and student assistant for the University of Makati (UMak). Built with Team DoErrorIn, providing instant citation-backed answers grounded strictly in official institutional documents and the UMak Student Handbook, interactive campus map visualization, and Taglish natural language query resolution. Awarded 2nd Runner Up in the hackathon.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel", "RAG / AI", "Vector Search"],
    href: "https://taga-askai.vercel.app",
    image: "/projects/taga-ask-preview.png",
    status: "Hackathon 2nd Runner Up",
    role: "Full-Stack & AI Developer (Team DoErrorIn)",
    problem: "Students struggled to find verified rules, schedules, and locations across scattered UMak documents.",
    highlights: [
      "Grounded AI responses strictly in official UMak Student Handbook citations via RAG",
      "Added Taglish natural-language query support and interactive campus map navigation",
      "Won 2nd Runner Up in the University of Makati hackathon"
    ]
  },
  {
    name: "OrgVault",
    description:
      "Guarded AI treasury platform for student organizations built for the Binance Hackathon on BNB Smart Chain Testnet (Chain ID 97). Supports MockPHP dues collection, Gemini AI receipt extraction, EIP-712 typed attestations, and on-chain category budget and vendor allowlist enforcement via OrgVault.sol.",
    stack: ["Next.js", "TypeScript", "Solidity", "BNB Smart Chain", "Gemini AI", "EIP-712", "Tailwind CSS", "Vercel"],
    href: "https://orgvault-eosin.vercel.app/",
    image: "/projects/orgvault-preview.png",
    status: "Binance Hackathon",
    role: "Full-Stack & Web3 Developer",
    problem: "Student organizations lacked transparent, verifiable tracking for member dues and expense approvals.",
    highlights: [
      "Built MockPHP dues payments and public ledger transparency on BSC Testnet (Chain ID 97)",
      "Integrated Gemini AI receipt extraction paired with backend EIP-712 typed attestations",
      "Enforced category spending caps and allowlisted vendors on-chain via OrgVault.sol"
    ]
  },
  {
    name: "Suri.AI",
    description:
      "AI-powered fact-checking platform built for the InterCICSkwela hackathon. Users submit a news article or claim, then Suri.AI cross-checks it with reliable sources and surfaces connected articles based on the result, showing credible sources for legitimate claims or related debunked misinformation for false or misleading ones.",
    stack: ["Next.js", "TypeScript", "Node.js", "Express", "Anthropic API", "Tailwind CSS"],
    href: "",
    image: "/projects/suri-ai-preview.png",
    status: "Hackathon Preview",
    role: "Full-Stack Developer (InterCICSkwela Hackathon)",
    problem: "Readers needed a fast way to verify claims and see supporting or debunking evidence side by side.",
    highlights: [
      "Built the Next.js submission UI and Node.js/Express verification API pipeline",
      "Integrated Anthropic API claim analysis with cross-referenced article matching",
      "Surfaced credible citations or related debunked misinformation clearly per claim"
    ]
  },
  {
    name: "Queen of Angels (QUACC)",
    description:
      "Multi-role community and childcare system with admin, staff, and guardian dashboards, password hashing, scholarship application flows, file uploads, and OTP verification.",
    stack: ["PHP", "Bootstrap 5", "MySQL", "Session Auth"],
    href: "",
    image: "/projects/quacc-preview.png",
    status: "Private/Not Deployed",
    role: "Full-Stack PHP Developer",
    problem: "Childcare and scholarship tracking relied on manual forms without role-based access or verification.",
    highlights: [
      "Implemented separate dashboards for Admin, Staff, and Guardians with session auth",
      "Added OTP verification, password hashing, document uploads, and scholarship workflows",
      "Designed normalized MySQL schemas for student, staff, and application records"
    ]
  },
  {
    name: "Street Fighter Arcade (.NET / C#)",
    description:
      "Classic 2D retro arcade fighting game developed in Visual Studio using C# and Windows Forms, featuring custom character sprite sheets (Ryu, Rene, Fumiko, Elena, Vincent), real-time combat physics, rage meters, stage selection, sound effects, and CPU AI. Recreated as an interactive playable arcade mini-game right in this portfolio.",
    stack: ["C#", ".NET", "WinForms", "Visual Studio", "Game Dev", "HTML5 Canvas"],
    href: "/game",
    image: "/projects/street-fighter-preview.jpg",
    status: "Playable Mini Game",
    role: "Game & Software Developer",
    problem: "Built as a desktop .NET fighting game and ported to the web so visitors can play directly in-browser.",
    highlights: [
      "Created multi-character sprite animation, hitboxes, rage meters, and CPU AI logic",
      "Recreated the combat engine in HTML5 Canvas as a playable portfolio mini-game",
      "Supports keyboard controls, stage selection, and arcade sound effects"
    ]
  },
  {
    name: "PharSayo",
    description:
      "Medication management PWA for barangay health units with role-based access, AI-assisted medication scanning, adherence tracking, and dashboards.",
    stack: ["PWA", "React", "AI", "Healthcare"],
    href: "",
    image: "/projects/pharsayo-preview.png",
    status: "Preview Only",
    role: "Frontend & Product Developer",
    problem: "Barangay health units needed mobile-friendly tools to track patient medication schedules and adherence.",
    highlights: [
      "Built an installable React PWA tailored for low-bandwidth community health workflows",
      "Added AI-assisted medication scanning and patient adherence dashboards",
      "Designed role-based views for health workers and patients"
    ]
  },
  {
    name: "Assignify",
    description:
      "Assignment management web app for organizing tasks, tracking progress, and keeping academic submissions easier to monitor in one focused workspace.",
    stack: ["Web App", "Task Management", "Dashboard", "Productivity"],
    href: "",
    image: "/projects/assignify-preview.png",
    status: "Preview Only",
    role: "Web Developer",
    problem: "Students juggling multiple deadlines lacked a distraction-free submission tracker.",
    highlights: [
      "Designed a clean status-driven dashboard for upcoming and completed coursework",
      "Organized tasks by priority, subject, and submission deadline"
    ]
  },
  {
    name: "BasuCash",
    description:
      "Cash flow and budget tracking project for managing transactions, monitoring expenses, and keeping simple financial records easier to review.",
    stack: ["Web App", "Finance", "Dashboard", "Tracking"],
    href: "",
    image: "/projects/basucash-preview.png",
    status: "Preview Only",
    role: "Web Developer",
    problem: "Everyday personal budgeting needed a quick, straightforward transaction and balance tracker.",
    highlights: [
      "Built income/expense logging with clear category summaries",
      "Focused on readable financial tables and mobile-friendly entry"
    ]
  },
  {
    name: "NC III Graphic Design Work",
    description:
      "A collection of layout, poster, and branding samples that shows visual design range alongside software development work.",
    stack: ["Graphic Design", "Layout", "Branding"],
    href: "",
    image: "/projects/design-work.svg",
    status: "Gallery",
    role: "Graphic Designer (TESDA NC III)",
    problem: "Showcasing visual hierarchy, typography, and layout fundamentals alongside engineering.",
    highlights: [
      "Poster compositions, brand identity concepts, and layout grids",
      "Applies directly to UI polish and product presentation"
    ]
  }
];

export const skills = [
  { group: "Frontend", items: ["Next.js", "React", "Tailwind CSS", "TypeScript", "Responsive design"] },
  { group: "Backend", items: ["C# / .NET", "Python", "Supabase", "PostgreSQL", "PHP", "MySQL", "REST APIs", "Node.js"] },
  { group: "Automation", items: ["Zapier", "monday.com", "Python Scripting", "Webhooks & Workflow Automation"] },
  { group: "Tools", items: ["Visual Studio", "VS Code", "Git/GitHub", "Vercel", "Netlify", "Figma", "Adobe Illustrator", "Adobe Photoshop"] },
  { group: "Design", items: ["Graphic design", "NC III certified", "Figma"] }
];

export const certificates = [
  {
    name: "Basics of UI UX Strategy",
    issuer: "UniAthena × Cambridge International Qualifications, UK",
    date: "12/2026",
    category: "Certifications",
    image: "/certificates/uniathena-ui-ux-strategy-2026.png",
    verifyUrl: "",
    fileUrl: "/certificates/uniathena-ui-ux-strategy-2026.pdf"
  },
  {
    name: "JavaScript Essentials 1 - Statement of Achievement",
    issuer: "Cisco Networking Academy & OpenEDG JS Institute",
    date: "12/2026",
    category: "Certifications",
    image: "/certificates/cisco-javascript-essentials-1-2026.png",
    verifyUrl: "",
    fileUrl: "/certificates/cisco-javascript-essentials-1-2026.pdf"
  },
  {
    name: "Operating Systems Basics - Certificate of Course Completion",
    issuer: "Cisco Networking Academy",
    date: "12/2026",
    category: "Certifications",
    image: "/certificates/cisco-operating-systems-basics-2026.png",
    verifyUrl: "",
    fileUrl: "/certificates/cisco-operating-systems-basics-2026.pdf"
  },
  {
    name: "Find Insights with AI - Certificate of Course Completion",
    issuer: "Cisco Networking Academy",
    date: "12/2026",
    category: "Certifications",
    image: "/certificates/cisco-find-insights-with-ai-2026.png",
    verifyUrl: "",
    fileUrl: "/certificates/cisco-find-insights-with-ai-2026.pdf"
  },
  {
    name: "NC III Graphic Design",
    issuer: "TESDA",
    date: "05/2025",
    category: "Certifications",
    image: "/certificates/nc-iii-graphic-design.jpg",
    verifyUrl: "",
    fileUrl: "/certificates/nc-iii-graphic-design.jpg"
  },
  {
    name: "Batang Techno: Building the Minds of Tomorrow's Innovators Hackathon - Participant",
    issuer: "Batangas State University - The National Engineering University",
    date: "03/2026",
    category: "Hackathons",
    image: "/certificates/batang-techno-hackathon.jpg",
    verifyUrl: "",
    fileUrl: "/certificates/batang-techno-hackathon.pdf"
  },
  {
    name: "InfoTechnOlympics 2025 Web Design Category - Participant",
    issuer: "University of Makati - College of Computing and Information Sciences",
    date: "10/2025",
    category: "Hackathons",
    image: "/certificates/infotechnolympics-2025.jpg",
    verifyUrl: "",
    fileUrl: "/certificates/infotechnolympics-2025.pdf"
  },
  {
    name: "Math and Physics Quiz Bee 2025 - Participant",
    issuer: "University of Makati - Department of Math and Physics",
    date: "10/2025",
    category: "Hackathons",
    image: "/certificates/ai-tech-cover-participation.jpg",
    verifyUrl: "",
    fileUrl: "/certificates/ai-tech-cover-participation.pdf"
  },
  {
    name: "AI Tech 2.0 - Participant",
    issuer: "University of Makati - College of Computing and Information Sciences",
    date: "04/2026",
    category: "Seminars & Webinars",
    image: "/certificates/ai-tech-2-participant.jpg",
    verifyUrl: "",
    fileUrl: "/certificates/ai-tech-2-participant.pdf"
  },
  {
    name: "Data Privacy Awareness (Cybersecurity Awareness Month 2026) - Participant",
    issuer: "Department of Information and Communications Technology (DICT) – Caraga Region",
    date: "10/2026",
    category: "Seminars & Webinars",
    image: "/certificates/dict-data-privacy-awareness-2026.png",
    verifyUrl: "",
    fileUrl: "/certificates/dict-data-privacy-awareness-2026.pdf"
  },
  {
    name: "Frontier Tech Trends: AI for IT-BPM Webinar - Certificate of Attendance",
    issuer: "Department of Information and Communications Technology (DICT) – ICT Industry Development Bureau",
    date: "12/2026",
    category: "Seminars & Webinars",
    image: "/certificates/dict-ai-it-bpm-2026.png",
    verifyUrl: "",
    fileUrl: "/certificates/dict-ai-it-bpm-2026.pdf"
  },
  {
    name: "Frontier Tech Trends: AI for Scalable Startups Webinar - Certificate of Attendance",
    issuer: "Department of Information and Communications Technology (DICT) – ICT Industry Development Bureau",
    date: "12/2026",
    category: "Seminars & Webinars",
    image: "/certificates/dict-ai-scalable-startups-2026.png",
    verifyUrl: "",
    fileUrl: "/certificates/dict-ai-scalable-startups-2026.pdf"
  },
  {
    name: "DevFest Manila 2026 Main Stage - Certificate of Attendance",
    issuer: "Google Developer Group Manila",
    date: "11/2026",
    category: "Seminars & Webinars",
    image: "/certificates/gdg-devfest-manila-2026.jpg",
    verifyUrl: "",
    fileUrl: "/certificates/gdg-devfest-manila-2026.jpg"
  }
];

export const designSamples = [
  {
    title: "Poster Layout Sample",
    category: "Poster",
    image: "/design/poster-sample.svg"
  },
  {
    title: "Branding Sample",
    category: "Branding",
    image: "/design/branding-sample.svg"
  }
];

export const timeline = [
  {
    year: "2026",
    title: "Officium Inc. / Marajo Group (Internship)",
    body: "Completed web developer internship at Officium Inc. / Marajo Group, migrating client real estate platforms to Next.js, Supabase, and Vercel across booking flows, dashboards, and integrations."
  },
  {
    year: "Aug – Dec 2026",
    title: "UMak Center for Information Technology (CIT) — MIP Help Desk Intern",
    body: "Served under the Makati Internship Program (MIP) at University of Makati CIT as IT Help Desk & Technical Support Intern—handling admin panel controls, technical troubleshooting, and student ID photo capture."
  },
  {
    year: "Dec 2026",
    title: "eLhui: Pawn to Ipon — 3rd Place (Cebuana Lhuillier × AWS Hackathon)",
    body: "Won 3rd Place in the Cebuana Lhuillier Hackathon in partnership with AWS by building eLhui: Pawn to Ipon, a Taglish-first web platform helping Filipinos transition from pawning to structured savings."
  },
  {
    year: "Nov 2026",
    title: "OrgVault — Binance Hackathon",
    body: "Built OrgVault, a guarded AI treasury for student organizations on BNB Smart Chain Testnet (Chain ID 97) combining Gemini AI receipt verification, EIP-712 attestations, and smart contract budget enforcement."
  },
  {
    year: "Oct 2026",
    title: "TAGA-asK AI — Hackathon 2nd Runner Up",
    body: "Built TAGA-asK AI with Team DoErrorIn, an authentic AI knowledge companion and interactive campus map for the University of Makati community, earning 2nd Runner Up honors in the hackathon."
  },
  {
    year: "May 2025",
    title: "NC III Graphic Design",
    body: "Developed layout, visual design, and presentation skills that support product and interface work."
  }
];

export const communities = [
  {
    name: "Google Developer Group (GDG) Manila",
    role: "Member",
    period: "2026 - Present",
    badge: "GDG",
    summary:
      "Active member of the Google Developer Group community in Manila, participating in DevFest Manila Main Stage, DevFest After Hours (with GDG Loyola at Ateneo de Manila University), and developer meetups."
  },
  {
    name: "AWS Community Philippines",
    role: "Member",
    period: "2026 - Present",
    badge: "AWS",
    summary:
      "Active member of the AWS developer community in the Philippines—attending sessions at the AWS Philippines office and competing in AWS-partnered builds including 3rd Place at the Cebuana Lhuillier × AWS Hackathon."
  }
];

export const communityPhotos = [
  {
    src: "/community/gdg-devfest-after-hours.jpg",
    alt: "DevFest Manila After Hours group photo with Google Developer Group Manila and GDG Loyola",
    label: "DevFest Manila After Hours · GDG",
    orientation: "landscape" as const
  },
  {
    src: "/community/aws-day-one.jpg",
    alt: "Jemkirk and fellow developers at the AWS Philippines It's Still Day One office wall",
    label: "AWS Philippines · It's Still Day One",
    orientation: "landscape" as const
  },
  {
    src: "/community/google-ph-sign.jpg",
    alt: "Google Philippines colorful outdoor logo sign",
    label: "Google Philippines",
    orientation: "portrait" as const
  },
  {
    src: "/community/gdg-devfest-photobooth.jpg",
    alt: "DevFest Manila Main Stage photobooth strips from November 28, 2026",
    label: "DevFest Manila Main Stage",
    orientation: "portrait" as const
  },
  {
    src: "/community/admu-gdg-loyola.jpg",
    alt: "Jemkirk at Ateneo de Manila University during DevFest Manila After Hours with GDG Loyola",
    label: "Ateneo de Manila · GDG Loyola",
    orientation: "portrait" as const
  }
];

export const assistantKnowledge = `
Portfolio owner: ${profile.name}
Title: ${profile.title}
Location: ${profile.location}
Summary: ${profile.tagline}
Education: University of Makati (UMak) - BS Computer Science (2025 - 2029); Makati High School - TVL ICT Programming (2023 - 2025, TESDA NC III Visual Graphic Design).
Services:
${services.map((service) => `- ${service.title}: ${service.description}`).join("\n")}
Experience & Timeline:
${timeline.map((item) => `- ${item.year} — ${item.title}: ${item.body}`).join("\n")}
Projects:
${projects.map((project) => `- ${project.name}: ${project.description} Tech: ${project.stack.join(", ")}. Status: ${project.status}.`).join("\n")}
Skills:
${skills.map((skill) => `- ${skill.group}: ${skill.items.join(", ")}`).join("\n")}
Communities:
${communities.map((community) => `- ${community.name} (${community.role}, ${community.period}): ${community.summary}`).join("\n")}
Certificates:
${certificates.map((certificate) => `- ${certificate.name}, ${certificate.issuer}, ${certificate.date}`).join("\n")}
`;