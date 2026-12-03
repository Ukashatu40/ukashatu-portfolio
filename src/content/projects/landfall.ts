import type { Project } from "@/types/project";

const repo = "https://github.com/Ukashatu40/landfal";

/** Team project: co-authors are credited and the user's share is stated. */
export const landfall: Project = {
  slug: "landfall",
  title: "Landfall",
  shortDescription:
    "A study-abroad platform with programmes, scholarships, applications, document uploads and payments, built with a team.",
  fullDescription: [
    "A platform for students applying to study abroad: programmes, scholarships, applications, document uploads, payments, a blog and notifications.",
    "The web app has four areas (admin, student portal, public site and sign-in), backed by a NestJS API. Payments run through Stripe, Paystack or a manual bank-transfer flow.",
  ],
  kind: "Full-stack web platform",
  primaryCategory: "full-stack",
  categories: ["full-stack"],
  featured: false,
  order: 8,
  year: 2026,
  provenance: "team",
  provenanceNote:
    "Built with the team at Trexo Technologies. I wrote 89 of the 182 backend commits; teammates wrote the rest of the backend and the frontend.",
  role: "Backend contributor",
  screenshots: [],

  repositoryUrl: repo,

  technologies: ["typescript", "nestjs", "nextjs", "mysql", "typeorm", "tanstack-query", "stripe", "docker"],
  programmingLanguages: ["typescript"],
  frameworks: ["nestjs", "nextjs", "react", "tanstack-query"],
  databases: ["mysql", "typeorm"],
  infrastructure: ["docker"],
  developerTools: ["swagger", "jwt", "handlebars", "jest"],
  integrations: ["stripe", "paystack", "cloudinary", "firebase"],

  engineeringConcepts: ["role-based access", "route guards", "payment integrations", "non-root containers"],
  keyFeatures: [
    "Programmes, scholarships and applications",
    "Document uploads",
    "Card payments through Stripe and Paystack, plus manual bank transfer",
    "Blog and push notifications",
    "Admin, student portal, public site and sign-in areas",
  ],
  architecture: {
    summary:
      "Architecture: a Next.js web app with admin, portal, site and sign-in areas calls a NestJS API that enforces six roles and stores data in MySQL; payments, file storage and push notifications use third-party services.",
    caption: "Figure 2. The platform's main parts.",
    description: [
      "The API enforces six roles with guards, plus guards that require a verified email and a completed profile before certain actions.",
    ],
    flow: [
      { id: "web", kind: "ui", title: "Web app", detail: "Admin, portal, public site" },
      { id: "api", kind: "service", title: "NestJS API", short: "API", detail: "Six roles, guards" },
      { id: "db", kind: "store", title: "MySQL", detail: "TypeORM migrations" },
    ],
    branches: [
      { from: "api", via: "sync", node: { id: "services", kind: "external", title: "Third-party services", short: "Services", detail: "Payments, files, push" } },
    ],
  },
  challenges: [
    {
      title: "Access that depends on who you are and how far you've got",
      problem: "Students, staff and admins need different access, and some actions need a verified email or a finished profile.",
      approach: "A roles guard covers six roles, with separate guards for email verification and profile completion.",
      evidence: [{ path: "api/src/common/guards/roles.guard.ts", url: `${repo}/blob/main/api/src/common/guards/roles.guard.ts` }],
    },
  ],
  engineeringDecisions: [],
  testing: { summary: "14 spec files, mostly for the blog services and controllers." },
  deployment: {
    summary: "Containerised for development.",
    items: ["Dockerfiles that run as a non-root user", "Docker Compose with Mailpit for email and an app profile"],
  },
  confidentialityNotes:
    "Landfall is a team project. The public repository is a rebranded copy of the original, so its history doesn't show individual authors; the commit counts above come from the original history.",
};
