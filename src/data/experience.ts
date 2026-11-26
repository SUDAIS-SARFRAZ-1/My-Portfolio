export interface Experience {
  company: string;
  role: string;
  period: string;
  location: string;
  isCurrent: boolean;
  type: "Internship" | "Agency & Leadership";
  summary: string;
  responsibilities: string[];
  technologies: string[];
}

export const experienceData: Experience[] = [
  {
    company: "CodTK",
    role: "Founder & CEO",
    period: "Oct 2026 — Present",
    location: "Lahore, Pakistan (Remote)",
    isCurrent: true,
    type: "Agency & Leadership",
    summary:
      "I founded CodTK, a software and digital growth company that builds web, mobile, SaaS, ERP and automation solutions for clients worldwide, and I lead a remote team of 4. I built codtk.com with Next.js and TypeScript, and I handle clients end to end, from discovery and contracts to delivery.",
    responsibilities: [
      "Defined the company's services, positioning, pricing model and delivery process.",
      "Signed paying clients, including a travel & tourism booking platform and a billboard advertising marketplace app.",
      "Designed, built and deployed codtk.com on Vercel behind Cloudflare, with technical SEO and AI-search visibility.",
      "Run outbound sales to businesses in the USA and Canada, and built the brand across LinkedIn, Facebook, Instagram and Fiverr.",
    ],
    technologies: ["Next.js", "TypeScript", "React", "Node.js", "PostgreSQL", "Docker", "CI/CD", "Cloudflare", "Vercel"],
  },
  {
    company: "Devline Solutions",
    role: "Full Stack Intern",
    period: "Aug 2026 — Nov 2026",
    location: "Lahore, Pakistan",
    isCurrent: false,
    type: "Internship",
    summary:
      "Completed a full-stack development roadmap covering React, Node.js, Express.js, REST APIs, SQL, databases, authentication, RBAC, state management, and DevOps, then shipped a complete e-commerce application end-to-end.",
    responsibilities: [
      "Completed a full-stack development roadmap covering React, Node.js, Express.js, REST APIs, SQL, databases, authentication, RBAC, state management, and DevOps.",
      "Developed a complete e-commerce application with customer interface, admin dashboard, authentication, RBAC, cart, and payment checkout.",
      "Implemented Zustand for client-side state management and TanStack React Query for API caching, mutations, loading, error handling, and server-state synchronization.",
      "Built backend APIs using Node.js, Express.js, and REST architecture with authentication and role-based authorization.",
      "Applied Git/GitHub workflows and development practices throughout project implementation.",
    ],
    technologies: ["React", "Node.js", "Express.js", "REST APIs", "SQL", "JWT", "RBAC", "Zustand", "TanStack React Query", "Git / GitHub"],
  },
];
