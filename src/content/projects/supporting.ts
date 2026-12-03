import type { Project } from "@/types/project";

/**
 * Supporting projects: shorter records with only the fields the inventory verifies.
 * Sections without verified content are simply left out.
 */

export const smartTravelInsights: Project = {
  slug: "smart-travel-insights",
  title: "Smart Travel Insights",
  shortDescription:
    "A travel dashboard combining weather, traffic and review sentiment from a small machine-learning service, with CSV and PDF export.",
  fullDescription: [
    "A dashboard for planning trips: current weather through an OpenWeatherMap proxy, traffic, and the sentiment of reviews scored by a machine-learning service. Users can keep a search history and export their data as CSV or PDF.",
  ],
  kind: "Full-stack app with an ML service",
  primaryCategory: "full-stack",
  categories: ["full-stack", "ai-data"],
  featured: false,
  order: 11,
  year: 2025,
  screenshots: [],
  repositoryUrl: "https://github.com/Ukashatu40/Unilink-backend-scaffold",

  technologies: ["javascript", "react", "express", "mongodb", "fastapi", "hugging-face", "tailwindcss"],
  programmingLanguages: ["javascript", "python"],
  frameworks: ["react", "vite", "tailwindcss", "framer-motion", "express", "fastapi"],
  databases: ["mongodb", "mongoose"],
  infrastructure: ["docker"],
  developerTools: ["jwt", "jest"],
  integrations: ["hugging-face"],

  engineeringConcepts: ["ml microservice", "graceful fallback", "streaming export", "per-user data"],
  keyFeatures: [
    "Review sentiment from a DistilBERT model fine-tuned on SST-2, served with FastAPI",
    "Weather through an OpenWeatherMap proxy",
    "Search history scoped to each user",
    "CSV and PDF export, streamed to the browser",
  ],
  architecture: {
    summary:
      "Architecture: a React dashboard calls an Express API, which stores per-user data in MongoDB and asks a FastAPI service for review sentiment.",
    caption: "Figure 2. The dashboard and its services.",
    description: [
      "The API calls the sentiment service and falls back to mock results if the service is unavailable, so the dashboard keeps working.",
    ],
    flow: [
      { id: "web", kind: "ui", title: "React dashboard", short: "Dashboard", detail: "Vite, Tailwind" },
      { id: "api", kind: "service", title: "Express API", short: "API", detail: "JWT, per-user data" },
      { id: "ml", kind: "service", title: "Sentiment service", short: "Sentiment", detail: "FastAPI, DistilBERT" },
    ],
    branches: [{ from: "api", via: "sync", node: { id: "db", kind: "store", title: "MongoDB", detail: "Users, history" } }],
  },
  challenges: [],
  engineeringDecisions: [],
  limitations: ["Traffic data is mocked.", "The repository still carries the name of the scaffold it started from."],
};

export const eduLink360: Project = {
  slug: "edulink360",
  title: "EduLink360",
  shortDescription:
    "The backend for an education platform (students, teachers, assignments, messages and portfolios) secured with Spring Security and JWT.",
  fullDescription: [
    "The backend for an education platform connecting students and teachers: assignments, messages, notifications, careers and portfolios.",
    "It has eight REST controllers, a file-storage service and a data seeder, and comes with entity-relationship diagrams and an integration guide for the frontend team.",
  ],
  kind: "Backend",
  primaryCategory: "backend",
  categories: ["backend"],
  featured: false,
  order: 12,
  year: 2025,
  provenance: "internship",
  provenanceNote: "Built during my internship at FlexiSAF, as part of a team.",
  role: "Main author (20 of 21 commits)",
  screenshots: [],

  technologies: ["java", "spring-boot", "spring-security", "postgresql", "spring-data-jpa", "docker"],
  programmingLanguages: ["java"],
  frameworks: ["spring-boot", "spring-security"],
  databases: ["postgresql", "spring-data-jpa"],
  infrastructure: ["docker", "render"],
  developerTools: ["jwt"],

  engineeringConcepts: ["jwt authentication", "spring security", "entity modelling", "file storage"],
  keyFeatures: [
    "Students, teachers, assignments, messages, notifications, careers and portfolios",
    "A JWT filter and token provider wired into Spring Security",
    "File storage for uploads",
    "Logical and physical entity-relationship diagrams",
  ],
  architecture: {
    summary:
      "Architecture: requests pass a JWT filter into eight REST controllers, which use a file-storage service and store data in PostgreSQL through Spring Data JPA.",
    caption: "Figure 2. A request through the backend.",
    description: ["Every request passes a JWT filter that validates the token before it reaches a controller."],
    flow: [
      { id: "client", kind: "ui", title: "Web client", short: "Client" },
      { id: "filter", kind: "service", title: "JWT filter", short: "JWT filter", detail: "Spring Security" },
      { id: "controllers", kind: "service", title: "REST controllers", short: "Controllers", detail: "Eight controllers" },
      { id: "db", kind: "store", title: "PostgreSQL", detail: "Spring Data JPA" },
    ],
    branches: [{ from: "controllers", via: "sync", node: { id: "files", kind: "service", title: "File storage", short: "Files", detail: "Uploads" } }],
    preview: ["filter", "controllers", "db"],
  },
  challenges: [],
  engineeringDecisions: [],
  deployment: { summary: "A multi-stage Dockerfile and a Render blueprint." },
};

export const foodDiscovery: Project = {
  slug: "food-discovery",
  title: "Food Discovery App",
  shortDescription:
    "A React Native app for finding restaurants, with infinite scroll, debounced search, filters and saved recent searches.",
  fullDescription: [
    "A mobile app for browsing restaurants. Lists load page by page as you scroll, search waits 300 ms after typing stops, and filter and sort options open in modals. Only recent searches are persisted between sessions.",
  ],
  kind: "Mobile app",
  primaryCategory: "frontend",
  categories: ["frontend"],
  featured: false,
  order: 13,
  year: 2026,
  screenshots: [],
  repositoryUrl: "https://github.com/Ukashatu40/food-discovery-platform",

  technologies: ["typescript", "react-native", "expo", "redux", "testing-library"],
  programmingLanguages: ["typescript"],
  frameworks: ["react-native", "expo", "redux"],
  databases: [],
  infrastructure: [],
  developerTools: ["jest", "testing-library"],

  engineeringConcepts: ["infinite scroll", "debounced search", "rtk query", "error boundary"],
  keyFeatures: [
    "Infinite scroll with FlashList",
    "Search debounced by 300 ms",
    "Filter and sort modals",
    "Only recent searches are persisted",
    "An error boundary around the app",
  ],
  architecture: {
    summary: "Architecture: screens use data hooks for infinite scroll and debounced search, which fetch through RTK Query from a mock data service.",
    caption: "Figure 2. Where the app's data comes from.",
    description: ["RTK Query handles fetching and caching; the data comes from a mock service, as there's no backend."],
    flow: [
      { id: "screens", kind: "ui", title: "Screens", detail: "FlashList, modals" },
      { id: "hooks", kind: "service", title: "Data hooks", short: "Hooks", detail: "Paging, 300 ms debounce" },
      { id: "rtk", kind: "service", title: "RTK Query", detail: "Fetching and caching" },
      { id: "data", kind: "store", title: "Mock data", detail: "No backend yet" },
    ],
  },
  challenges: [],
  engineeringDecisions: [],
  testing: { summary: "6 test files with Jest (jest-expo) and React Native Testing Library." },
  limitations: ["The app runs on mock data; there's no backend."],
};

export const cryptoWeatherNexus: Project = {
  slug: "cryptoweather-nexus",
  title: "CryptoWeather Nexus",
  shortDescription:
    "A dashboard of live crypto prices, city weather and news, streaming prices over a WebSocket that reconnects with backoff.",
  fullDescription: [
    "A dashboard that combines crypto prices, weather for selected cities and news, with favourites and in-app notifications. Prices stream live from CoinCap over a WebSocket.",
  ],
  kind: "Frontend app",
  primaryCategory: "frontend",
  categories: ["frontend"],
  featured: false,
  order: 14,
  year: 2025,
  provenance: "assessment",
  provenanceNote: "Built as a submission against a provided design.",
  coverImage: { src: "/projects/cryptoweather-nexus/dashboard.jpg", alt: "The CryptoWeather Nexus dashboard with three panels: weather for London, New York and Tokyo, live cryptocurrency prices, and the latest crypto news.", width: 1440, height: 900 },
  screenshots: [],
  repositoryUrl: "https://github.com/Ukashatu40/cryptoweather-nexus",
  liveUrl: "https://cryptoweather-nexus-mu.vercel.app",

  technologies: ["typescript", "nextjs", "react", "redux", "chartjs", "tailwindcss"],
  programmingLanguages: ["typescript"],
  frameworks: ["nextjs", "react", "redux", "chartjs", "framer-motion", "tailwindcss"],
  databases: [],
  infrastructure: ["vercel"],
  developerTools: [],

  engineeringConcepts: ["websockets", "reconnect with backoff", "redux slices", "dynamic routes"],
  keyFeatures: [
    "Live crypto prices over a WebSocket",
    "Weather and news panels",
    "Favourites and notifications",
    "Detail pages on dynamic routes",
  ],
  architecture: {
    summary: "Architecture: a WebSocket client receives CoinCap prices and reconnects with exponential backoff, feeding Redux slices that the dashboard renders.",
    caption: "Figure 2. Live prices from stream to screen.",
    description: ["Six Redux slices hold crypto, weather, news, favourites, notifications and theme state."],
    flow: [
      { id: "stream", kind: "external", title: "CoinCap stream", short: "CoinCap", detail: "WebSocket prices" },
      { id: "client", kind: "service", title: "WebSocket client", short: "Socket", detail: "Backoff reconnect" },
      { id: "store", kind: "service", title: "Redux store", short: "Redux", detail: "Six slices" },
      { id: "ui", kind: "ui", title: "Dashboard", detail: "Charts, favourites" },
    ],
    preview: ["client", "store", "ui"],
  },
  challenges: [
    {
      title: "A live feed that recovers",
      problem: "WebSocket connections drop, and reconnecting immediately in a loop can make things worse.",
      approach: "The client reconnects with exponential backoff.",
      evidence: [{ path: "src/lib/websocket.ts", url: "https://github.com/Ukashatu40/cryptoweather-nexus/blob/main/src/lib/websocket.ts" }],
    },
  ],
  engineeringDecisions: [],
};
