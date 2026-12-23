import { certificates, communities, profile, projects, services, skills, timeline } from "@/data/portfolio";

const normalize = (value: string) => value.toLowerCase().replace(/[^a-z0-9.+#\s]/g, " ");

const includesAny = (question: string, terms: string[]) => terms.some((term) => question.includes(term));

const formatList = (items: string[]) => items.join(", ");

const projectAliases: Record<string, string[]> = {
  "Marajo Group": ["marajo", "real estate"],
  "eLhui: Pawn to Ipon": ["elhui", "cebuana", "pawn", "ipon", "sangla"],
  "TAGA-asK AI": ["taga-ask", "taga ask", "tagaask", "handbook", "campus map"],
  OrgVault: ["orgvault", "org vault", "binance", "treasury", "bnb", "bsc", "solidity"],
  "Suri.AI": ["suri", "fact check", "fact-check", "factcheck", "intercicskwela"],
  "Queen of Angels (QUACC)": ["quacc", "queen of angels", "child care", "childcare"],
  "Street Fighter Arcade (.NET / C#)": ["street fighter", "arcade", "fighting game"],
  PharSayo: ["pharsayo", "medication", "prescription", "barangay"],
  Assignify: ["assignify", "submission", "deadline"],
  BasuCash: ["basucash", "budget tracker", "cash flow"]
};

export function answerPortfolioQuestion(prompt: string) {
  const question = normalize(prompt);

  if (!question.trim()) {
    return "Ask me about Jemkirk's projects, internships (Officium & UMak CIT MIP), automation (Python, Zapier, monday.com), Cisco/DICT/GDG certificates, communities, or contact details.";
  }

  // Specific project lookup by project name or alias
  const matchedProject = projects.find((item) => {
    const normalizedName = normalize(item.name);
    if (question.includes(normalizedName)) return true;
    const aliases = projectAliases[item.name] ?? [];
    return aliases.some((alias) => question.includes(alias));
  });

  if (matchedProject && !includesAny(question, ["certificate", "cert", "cisco", "dict", "community", "member", "mip", "cit", "help desk"])) {
    const availability = matchedProject.href
      ? `Live link: ${matchedProject.href}`
      : "This project is shown as a preview only for privacy.";
    return `${matchedProject.name}: ${matchedProject.description} Tech used: ${formatList(matchedProject.stack)}. ${availability}`;
  }

  if (includesAny(question, ["cisco", "operating systems", "find insights", "javascript essentials", "openedg"])) {
    const ciscoCerts = certificates.filter((c) => c.issuer.toLowerCase().includes("cisco"));
    return `Jemkirk holds ${ciscoCerts.length} Cisco Networking Academy verified credentials: ${ciscoCerts.map((c) => `${c.name} (${c.date})`).join("; ")}.`;
  }

  if (includesAny(question, ["dict", "data privacy", "frontier tech", "it-bpm", "scalable startups"])) {
    const dictCerts = certificates.filter((c) => c.issuer.toLowerCase().includes("dict"));
    return `Jemkirk has ${dictCerts.length} DICT certificates: ${dictCerts.map((c) => `${c.name} (${c.issuer}, ${c.date})`).join("; ")}.`;
  }

  if (includesAny(question, ["certificate", "certification", "cert", "nc iii", "tesda", "devfest", "uniathena", "ui ux", "cambridge"])) {
    return `Jemkirk holds ${certificates.length} certificates, including: ${certificates.map((item) => `${item.name} (${item.issuer}, ${item.date})`).join("; ")}.`;
  }

  if (includesAny(question, ["mip", "cit", "help desk", "helpdesk", "makati internship", "troubleshooting", "id picture"])) {
    return "University of Makati — Center for Information Technology (CIT) | IT Help Desk & Technical Support Intern (Makati Internship Program, Aug – Dec 2026): Managed IT help desk operations, administrative system controls, hardware/software troubleshooting, and student ID photo capture workflows.";
  }

  if (includesAny(question, ["officium", "internship", "intern", "experience", "timeline", "job", "history"])) {
    return timeline.map((item) => `${item.year} — ${item.title}: ${item.body}`).join(" | ");
  }

  if (includesAny(question, ["automation", "zapier", "monday", "workflow", "python"])) {
    return "Jemkirk builds custom workflow automations using Python, Zapier, monday.com, and webhooks/REST APIs — connecting apps, automating business processes, and eliminating repetitive manual tasks.";
  }

  if (includesAny(question, ["community", "communities", "gdg", "google developer", "aws", "member", "organization", "org"])) {
    return `Communities & memberships: ${communities.map((c) => `${c.name} (${c.role}, ${c.period}) — ${c.summary}`).join(" | ")}`;
  }

  if (includesAny(question, ["hackathon", "winner", "award", "podium", "3rd place", "runner up"])) {
    return "Hackathon highlights: 3rd Place at Cebuana Lhuillier × AWS Hackathon (eLhui: Pawn to Ipon, Dec 2026), 2nd Runner Up at InfoTech Hackathon (TAGA-asK AI, Oct 2026), Binance Hackathon participant (OrgVault on BNB Smart Chain, Nov 2026), and InterCICSkwela Hackathon (Suri.AI).";
  }

  if (includesAny(question, ["education", "school", "college", "university", "umak", "bscs", "computer science", "degree"])) {
    return "Jemkirk is a BS Computer Science student at the University of Makati (2025 – 2029) and graduated from Makati High School TVL ICT Programming (2023 – 2025) with TESDA NC III Visual Graphic Design certification.";
  }

  if (includesAny(question, ["service", "hire", "freelance", "offer", "build for"])) {
    return `Services offered: ${services.map((s) => `${s.title} (${s.description})`).join(" | ")}`;
  }

  if (includesAny(question, ["project", "portfolio", "work", "built", "system", "app", "website"])) {
    return `Jemkirk's featured projects are ${projects
      .filter((item) => item.name !== "NC III Graphic Design Work")
      .map((item) => item.name)
      .join(", ")}. Click any project card to view its case study and details.`;
  }

  if (includesAny(question, ["skill", "stack", "technology", "technologies", "tech", "language", "framework"])) {
    return skills.map((group) => `${group.group}: ${formatList(group.items)}`).join(" | ");
  }

  if (includesAny(question, ["contact", "email", "linkedin", "github", "reach", "message"])) {
    return `You can contact Jemkirk at ${profile.email}. GitHub: https://github.com/${profile.github} | LinkedIn: ${profile.linkedin}`;
  }

  if (includesAny(question, ["who", "about", "jemkirk", "jeo", "utana", "location", "philippines", "software engineer"])) {
    return `${profile.name} is a Software Engineer / Full-Stack Web Developer and BSCS student at UMak based in the ${profile.location}. He builds web apps (Next.js, TypeScript, Supabase, C#/.NET, PHP/MySQL) and workflow automations (Python, Zapier, monday.com), completed internships at Officium Inc. and UMak CIT (MIP), holds Cisco Networking Academy & TESDA NC III certifications, and is a member of GDG Manila and AWS Community Philippines.`;
  }

  return "I can answer questions about Jemkirk's projects, internships (Officium Inc. & UMak CIT MIP), automation (Python, Zapier, monday.com), Cisco/DICT/GDG certificates, GDG Manila & AWS communities, skills, and contact details. Try asking about eLhui, OrgVault, TAGA-asK AI, Cisco certs, or his tech stack!";
}
