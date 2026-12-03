import type { Project } from "@/types/project";

/**
 * Work built while following a course or curriculum. Shown with a "Course project" label
 * and kept short: the point is what it shows about frontend skills, not originality.
 */

export const printForge: Project = {
  slug: "printforge",
  title: "PrintForge",
  shortDescription:
    "A Next.js catalogue of 3D-printable models, browsable by category, with a detail page for each model.",
  fullDescription: [
    "A catalogue of 3D-printable models built with the Next.js App Router: 52 models in 10 categories, browsable by category or by a search on name and description, each with its own detail page.",
  ],
  kind: "Web app",
  primaryCategory: "frontend",
  categories: ["frontend"],
  featured: false,
  order: 20,
  year: 2026,
  provenance: "course",
  provenanceNote: "Built while following a Next.js course.",
  coverImage: { src: "/projects/printforge/models.jpg", alt: "The PrintForge 3D models page: a search box, a category list on the left and a grid of model cards with names, descriptions, category pills and like counts.", width: 1440, height: 900 },
  screenshots: [],
  repositoryUrl: "https://github.com/Ukashatu40/next.js-projects/tree/main/printforge-project",
  liveUrl: "https://printforge-project.vercel.app",

  technologies: ["typescript", "nextjs", "react", "tailwindcss"],
  programmingLanguages: ["typescript"],
  frameworks: ["nextjs", "react", "tailwindcss"],
  databases: [],
  infrastructure: ["vercel"],
  developerTools: [],

  engineeringConcepts: ["app router", "dynamic routes", "nested layouts"],
  keyFeatures: ["52 models in 10 categories", "Search by name or description, kept in the URL", "Category pages and model detail pages on dynamic routes"],
  challenges: [],
  engineeringDecisions: [],
  deployment: { summary: "Deployed on Vercel." },
};

export const ecomFiltering: Project = {
  slug: "ecommerce-advanced-filtering",
  title: "E-commerce Advanced Filtering",
  shortDescription:
    "A React and TypeScript storefront with combined filters: category, price range, keyword and search, over a product API.",
  fullDescription: [
    "A storefront page built with React and TypeScript that loads products from a public product API and filters them by category, price range, keyword and a search query at the same time. Filter state lives in one React context shared by the sidebar and the product grid.",
  ],
  kind: "Web app",
  primaryCategory: "frontend",
  categories: ["frontend"],
  featured: false,
  order: 21,
  year: 2025,
  provenance: "course",
  provenanceNote: "Built while following a React course.",
  coverImage: { src: "/projects/ecommerce-advanced-filtering/store.jpg", alt: "The React Store page: a sidebar with search, minimum and maximum price, category options and keyword buttons, next to a grid of products with prices.", width: 1440, height: 900 },
  screenshots: [],
  repositoryUrl: "https://github.com/Ukashatu40/ecom-advanced-filteration",
  liveUrl: "https://ecom-advanced-filteration.vercel.app",

  technologies: ["typescript", "react", "vite", "react-router", "tailwindcss"],
  programmingLanguages: ["typescript"],
  frameworks: ["react", "vite", "react-router", "tailwindcss"],
  databases: [],
  infrastructure: ["vercel"],
  developerTools: [],

  engineeringConcepts: ["combined filters", "react context", "client-side routing"],
  keyFeatures: [
    "Filters by category, price range, keyword and search, combined",
    "Product detail pages",
    "Top sellers and popular posts panels",
  ],
  challenges: [],
  engineeringDecisions: [],
  deployment: { summary: "Deployed on Vercel." },
};

export const d3DataVisualization: Project = {
  slug: "d3-data-visualization",
  title: "D3 Data Visualisations",
  shortDescription:
    "Five charts in D3: a bar chart of US GDP, a scatterplot of cycling doping data, a temperature heat map, an education choropleth and a sales treemap.",
  fullDescription: [
    "Five data visualisations built with D3 for freeCodeCamp's Data Visualization curriculum: a bar chart of US GDP, a scatterplot of professional cycling times and doping allegations, a heat map of global temperature variance, a choropleth of US education levels by county, and a treemap of video game sales.",
    "Each chart loads its dataset over the network and has axes, a legend where needed, and tooltips.",
  ],
  kind: "Data visualisation",
  primaryCategory: "frontend",
  categories: ["frontend", "ai-data"],
  featured: false,
  order: 22,
  year: 2025,
  provenance: "course",
  provenanceNote: "freeCodeCamp Data Visualization curriculum projects.",
  coverImage: { src: "/projects/d3-data-visualization/treemap.jpg", alt: "A treemap of the top 100 best-selling video games, grouped by platform into coloured blocks sized by sales.", width: 1440, height: 900 },
  screenshots: [
    { src: "/projects/d3-data-visualization/bar.jpg", alt: "A bar chart of United States GDP from 1947 to 2015.", width: 1440, height: 900, caption: "Bar chart: US GDP by quarter." },
    { src: "/projects/d3-data-visualization/scatter.jpg", alt: "A scatterplot of professional cycling race times by year, with riders coloured by whether they faced doping allegations.", width: 1440, height: 900, caption: "Scatterplot: race times and doping allegations." },
    { src: "/projects/d3-data-visualization/heat.jpg", alt: "A heat map of monthly global land-surface temperature from 1753 to 2015, with a colour legend.", width: 1440, height: 900, caption: "Heat map: monthly temperature variance." },
    { src: "/projects/d3-data-visualization/choropleth.jpg", alt: "A choropleth map of US counties shaded by the share of adults with a bachelor's degree or higher.", width: 1440, height: 900, caption: "Choropleth: educational attainment by county." },
  ],
  repositoryUrl: "https://github.com/Ukashatu40/bar-chart-project",
  relatedRepositories: [
    { label: "Scatterplot", url: "https://github.com/Ukashatu40/scatterplot-project" },
    { label: "Heat map", url: "https://github.com/Ukashatu40/heat-map-project" },
    { label: "Choropleth", url: "https://github.com/Ukashatu40/choropleth-project" },
    { label: "Treemap", url: "https://github.com/Ukashatu40/tree-map-project" },
  ],

  technologies: ["javascript", "d3"],
  programmingLanguages: ["javascript"],
  frameworks: ["d3"],
  databases: [],
  infrastructure: [],
  developerTools: [],

  engineeringConcepts: ["data visualisation", "scales and axes", "geographic projection"],
  keyFeatures: ["Bar chart", "Scatterplot", "Heat map", "Choropleth map", "Treemap"],
  challenges: [],
  engineeringDecisions: [],
};
