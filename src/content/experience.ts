import type { Certification, EducationEntry, ExperienceEntry } from "@/types/content";

/**
 * Roles, dates and certifications as written on the résumé (Google Drive PDF, read 2026-12-03).
 * Highlights keep the résumé's facts but leave out percentages and counts that
 * aren't verified in the code.
 */

export const experience: readonly ExperienceEntry[] = [
  {
    organisation: "Ratel Plus Nigeria",
    roles: [
      {
        title: "Software Engineer (Web)",
        start: "May 2026",
        end: null,
        location: "Kano, Nigeria",
        highlights: [
          "Built the inventory and equipment management system in NestJS, Next.js, PostgreSQL and Prisma: warehouses, stock movements, equipment assignments, maintenance and audit logging.",
          "Role-based access, validation, filtering, search, pagination and reporting across the inventory workflows, delivered end to end across frontend and backend.",
        ],
      },
      {
        title: "Assistant Technical Officer (NYSC)",
        start: "June 2025",
        end: "May 2026",
        location: "Kano, Nigeria",
        highlights: [
          "Supported network services and system configuration across several operational sites.",
          "Helped with infrastructure deployment, maintenance and technical support in production, and with troubleshooting connectivity issues alongside the engineering teams.",
        ],
      },
    ],
    projects: ["telecom-subscriber-platform", "financial-system-of-record", "inventory-management"],
  },
  {
    organisation: "Zetheta Algorithms",
    roles: [
      {
        title: "Software Engineering Intern",
        start: "May 2026",
        end: null,
        location: "Remote",
        highlights: [
          "Built a payment orchestration platform, an event-driven notification engine and a double-entry neo-banking ledger with NestJS, Fastify, PostgreSQL, Prisma and Docker.",
          "Used PostgreSQL advisory locks, ACID transactions and immutable audit logs to keep money and messages consistent under concurrency.",
          "Wrote the API documentation, database schemas, architecture decision records and automated test suites.",
        ],
      },
    ],
    projects: [
      "double-entry-ledger",
      "payment-orchestration-engine",
      "event-driven-notification-engine",
      "kyc-aml-orchestrator",
      "high-throughput-payments-architecture",
      "fraud-detection-architecture",
    ],
  },
  {
    organisation: "Trexo Technologies",
    roles: [
      {
        title: "Backend Engineer",
        start: "February 2026",
        end: "April 2026",
        location: "Abuja, Nigeria",
        highlights: [
          "Built the content-management backend of a study-abroad platform in NestJS: posts, comments with replies, categories, tags, likes, bookmarks and role-based access.",
          "Modelled many-to-many and hierarchical relations with database constraints and indexed queries.",
        ],
      },
    ],
    projects: ["landfall"],
  },
  {
    organisation: "FlexiSAF Edusoft",
    roles: [
      {
        title: "Backend Developer Intern (Java, Spring)",
        start: "September 2025",
        end: "December 2025",
        location: "Abuja / Remote",
        highlights: [
          "Designed and maintained REST APIs in Java and Spring Boot.",
          "Fixed frontend integration problems with backward-compatible handling of inconsistent payload keys and stricter payload validation, and checked API contracts with the frontend developers before deployment.",
        ],
      },
    ],
    projects: ["edulink360"],
  },
];

export const education: readonly EducationEntry[] = [
  {
    institution: "Sharda University",
    qualification: "BSc Computer Science",
    location: "Greater Noida, India",
    start: "September 2021",
    end: "August 2024",
  },
];

export const certifications: readonly Certification[] = [
  { name: "JavaScript Developer Certification", issuer: "freeCodeCamp" },
  { name: "Python Developer Certification", issuer: "freeCodeCamp" },
  { name: "Back End Development and APIs", issuer: "freeCodeCamp" },
  { name: "Relational Database", issuer: "freeCodeCamp" },
  { name: "Backend Development Internship", issuer: "FlexiSAF Edusoft" },
  { name: "Introduction to Machine Learning", issuer: "Kaggle" },
];
