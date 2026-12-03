import {
  siApachekafka,
  siCaddy,
  siChartdotjs,
  siD3,
  siCloudinary,
  siDocker,
  siExpo,
  siExpress,
  siFastapi,
  siFastify,
  siFirebase,
  siGithubactions,
  siGrafana,
  siHandlebarsdotjs,
  siHaproxy,
  siHuggingface,
  siHypothesis,
  siI18next,
  siJaeger,
  siJavascript,
  siJest,
  siJsonwebtokens,
  siK6,
  siKamailio,
  siLinux,
  siMongodb,
  siMongoose,
  siMysql,
  siNestjs,
  siNextdotjs,
  siNginx,
  siNodedotjs,
  siOpenjdk,
  siOpentelemetry,
  siPino,
  siPostgresql,
  siPrisma,
  siPrometheus,
  siPydantic,
  siPytest,
  siPython,
  siRabbitmq,
  siRadixui,
  siReact,
  siReacthookform,
  siReactquery,
  siReactrouter,
  siRedis,
  siRedux,
  siRender,
  siSocketdotio,
  siSpringboot,
  siSpringsecurity,
  siSqlalchemy,
  siSqlite,
  siStripe,
  siSwagger,
  siTailwindcss,
  siTestinglibrary,
  siTurborepo,
  siTypeorm,
  siTypescript,
  siVercel,
  siVite,
  siVitest,
  siZod,
  type SimpleIcon,
} from "simple-icons";

import type { TechLayer } from "@/types/content";

/**
 * Technology registry (docs/portfolio-design-direction.md §9.4).
 * One record per technology. Marks come from Simple Icons and render monochrome;
 * a technology without a mark gets a two-letter monogram in the same tile, and its
 * name is always shown beside the tile, so no logo has to be recognised on its own.
 */
export type Technology = {
  slug: TechSlug;
  name: string;
  layer: TechLayer;
  icon?: SimpleIcon;
  monogram?: string;
};

type Entry = Omit<Technology, "slug">;

const registry = {
  // Languages
  typescript: { name: "TypeScript", layer: "language", icon: siTypescript },
  javascript: { name: "JavaScript", layer: "language", icon: siJavascript },
  python: { name: "Python", layer: "language", icon: siPython },
  java: { name: "Java", layer: "language", icon: siOpenjdk },
  sql: { name: "SQL", layer: "language", monogram: "SQ" },

  // Backend runtimes and frameworks
  nodejs: { name: "Node.js", layer: "backend", icon: siNodedotjs },
  nestjs: { name: "NestJS", layer: "backend", icon: siNestjs },
  fastify: { name: "Fastify", layer: "backend", icon: siFastify },
  express: { name: "Express", layer: "backend", icon: siExpress },
  fastapi: { name: "FastAPI", layer: "backend", icon: siFastapi },
  pydantic: { name: "Pydantic", layer: "backend", icon: siPydantic },
  "spring-boot": { name: "Spring Boot", layer: "backend", icon: siSpringboot },
  "spring-security": { name: "Spring Security", layer: "backend", icon: siSpringsecurity },
  "socket-io": { name: "Socket.IO", layer: "backend", icon: siSocketdotio },
  grpc: { name: "gRPC", layer: "backend", monogram: "gR" },

  // Frontend
  react: { name: "React", layer: "frontend", icon: siReact },
  "react-native": { name: "React Native", layer: "frontend", icon: siReact },
  nextjs: { name: "Next.js", layer: "frontend", icon: siNextdotjs },
  vite: { name: "Vite", layer: "frontend", icon: siVite },
  expo: { name: "Expo", layer: "frontend", icon: siExpo },
  "tanstack-query": { name: "TanStack Query", layer: "frontend", icon: siReactquery },
  "react-router": { name: "React Router", layer: "frontend", icon: siReactrouter },
  "react-hook-form": { name: "React Hook Form", layer: "frontend", icon: siReacthookform },
  radix: { name: "Radix UI", layer: "frontend", icon: siRadixui },
  redux: { name: "Redux Toolkit", layer: "frontend", icon: siRedux },
  zustand: { name: "Zustand", layer: "frontend", monogram: "Zu" },
  tailwindcss: { name: "Tailwind CSS", layer: "frontend", icon: siTailwindcss },
  i18next: { name: "i18next", layer: "frontend", icon: siI18next },
  chartjs: { name: "Chart.js", layer: "frontend", icon: siChartdotjs },
  d3: { name: "D3", layer: "frontend", icon: siD3 },
  recharts: { name: "Recharts", layer: "frontend", monogram: "Rc" },
  "framer-motion": { name: "Framer Motion", layer: "frontend", monogram: "FM" },

  // Data
  postgresql: { name: "PostgreSQL", layer: "data", icon: siPostgresql },
  mysql: { name: "MySQL", layer: "data", icon: siMysql },
  mongodb: { name: "MongoDB", layer: "data", icon: siMongodb },
  sqlite: { name: "SQLite", layer: "data", icon: siSqlite },
  redis: { name: "Redis", layer: "data", icon: siRedis },
  prisma: { name: "Prisma", layer: "data", icon: siPrisma },
  typeorm: { name: "TypeORM", layer: "data", icon: siTypeorm },
  sqlalchemy: { name: "SQLAlchemy", layer: "data", icon: siSqlalchemy },
  alembic: { name: "Alembic", layer: "data", monogram: "Al" },
  mongoose: { name: "Mongoose", layer: "data", icon: siMongoose },
  "spring-data-jpa": { name: "Spring Data JPA", layer: "data", monogram: "JP" },
  pgbouncer: { name: "PgBouncer", layer: "data", monogram: "PB" },

  // Messaging and jobs
  kafka: { name: "Apache Kafka", layer: "messaging", icon: siApachekafka },
  rabbitmq: { name: "RabbitMQ", layer: "messaging", icon: siRabbitmq },
  bullmq: { name: "BullMQ", layer: "messaging", monogram: "BQ" },
  protobuf: { name: "Protocol Buffers", layer: "messaging", monogram: "Pb" },

  // Infrastructure and operations
  docker: { name: "Docker", layer: "infrastructure", icon: siDocker },
  "github-actions": { name: "GitHub Actions", layer: "infrastructure", icon: siGithubactions },
  linux: { name: "Linux", layer: "infrastructure", icon: siLinux },
  systemd: { name: "systemd", layer: "infrastructure", monogram: "sd" },
  nginx: { name: "Nginx", layer: "infrastructure", icon: siNginx },
  caddy: { name: "Caddy", layer: "infrastructure", icon: siCaddy },
  haproxy: { name: "HAProxy", layer: "infrastructure", icon: siHaproxy },
  opentelemetry: { name: "OpenTelemetry", layer: "infrastructure", icon: siOpentelemetry },
  prometheus: { name: "Prometheus", layer: "infrastructure", icon: siPrometheus },
  grafana: { name: "Grafana", layer: "infrastructure", icon: siGrafana },
  jaeger: { name: "Jaeger", layer: "infrastructure", icon: siJaeger },
  pino: { name: "Pino", layer: "infrastructure", icon: siPino },
  render: { name: "Render", layer: "infrastructure", icon: siRender },
  vercel: { name: "Vercel", layer: "infrastructure", icon: siVercel },
  "amazon-s3": { name: "Amazon S3", layer: "infrastructure", monogram: "S3" },
  open5gs: { name: "Open5GS", layer: "infrastructure", monogram: "5G" },
  kamailio: { name: "Kamailio", layer: "infrastructure", icon: siKamailio },

  // Testing
  jest: { name: "Jest", layer: "testing", icon: siJest },
  vitest: { name: "Vitest", layer: "testing", icon: siVitest },
  pytest: { name: "pytest", layer: "testing", icon: siPytest },
  hypothesis: { name: "Hypothesis", layer: "testing", icon: siHypothesis },
  schemathesis: { name: "Schemathesis", layer: "testing", monogram: "Sc" },
  playwright: { name: "Playwright", layer: "testing", monogram: "Pw" },
  "testing-library": { name: "Testing Library", layer: "testing", icon: siTestinglibrary },
  k6: { name: "k6", layer: "testing", icon: siK6 },

  // Developer tools and libraries
  zod: { name: "Zod", layer: "tooling", icon: siZod },
  swagger: { name: "Swagger / OpenAPI", layer: "tooling", icon: siSwagger },
  turborepo: { name: "Turborepo", layer: "tooling", icon: siTurborepo },
  jwt: { name: "JSON Web Tokens", layer: "tooling", icon: siJsonwebtokens },
  "decimal-js": { name: "decimal.js", layer: "tooling", monogram: "D." },
  handlebars: { name: "Handlebars", layer: "tooling", icon: siHandlebarsdotjs },
  clamav: { name: "ClamAV", layer: "tooling", monogram: "Cv" },

  // Third-party services
  stripe: { name: "Stripe", layer: "integration", icon: siStripe },
  paystack: { name: "Paystack", layer: "integration", monogram: "Ps" },
  cloudinary: { name: "Cloudinary", layer: "integration", icon: siCloudinary },
  firebase: { name: "Firebase Cloud Messaging", layer: "integration", icon: siFirebase },
  "hugging-face": { name: "Hugging Face", layer: "integration", icon: siHuggingface },
} as const satisfies Record<string, Entry>;

export type TechSlug = keyof typeof registry;

/** Every technology slug, for validation and the admin's technology picker. */
export const techSlugs = Object.keys(registry) as TechSlug[];

/** Display order of layers, and their labels where a list is grouped. */
export const techLayers: readonly { layer: TechLayer; label: string }[] = [
  { layer: "language", label: "Languages" },
  { layer: "backend", label: "Backend" },
  { layer: "frontend", label: "Frontend" },
  { layer: "data", label: "Data" },
  { layer: "messaging", label: "Messaging and jobs" },
  { layer: "infrastructure", label: "Infrastructure and operations" },
  { layer: "testing", label: "Testing" },
  { layer: "tooling", label: "Developer tools" },
  { layer: "integration", label: "Third-party services" },
];

const layerRank = new Map(techLayers.map(({ layer }, index) => [layer, index]));

export function getTechnology(slug: TechSlug): Technology {
  const entry: Entry = registry[slug];
  return { slug, ...entry };
}

export function isTechSlug(value: string): value is TechSlug {
  return Object.hasOwn(registry, value);
}

/** Sorts by layer (language first), keeping the given order inside a layer. */
export function sortByLayer(slugs: readonly TechSlug[]): TechSlug[] {
  return [...slugs].sort(
    (a, b) => (layerRank.get(registry[a].layer) ?? 0) - (layerRank.get(registry[b].layer) ?? 0),
  );
}
