export type Status = "Experimental" | "In development" | "Completed" | "Planned";

export const categories = ["AI Applications", "Agents & Chatbots", "Machine Learning", "Finance", "Data & SQL"] as const;
export type Category = (typeof categories)[number];

export type Project = {
  slug: string; title: string; category: Category; status: Status;
  summary: string; overview: string; architecture: string;
  stack: string[]; features: string[]; notes: string[];
  repo: string; demo: string; screenshots: string[]; // files in /public
};

export const projects: Project[] = [
  {
    slug: "omnix-ai", title: "OMNIX AI", category: "AI Applications", status: "In development",
    summary: "An AI-powered desktop assistant with an Electron and React frontend and a Python backend.",
    overview: "A desktop assistant that pairs a web-technology interface with a Python backend for AI features.",
    architecture: "Electron shell with a React user interface, communicating with a Python backend.",
    stack: ["Electron", "React", "Python"],
    features: ["Phase 1 backend implementation (add the verified feature list and test results here)"],
    notes: ["Desktop execution still requires verification.", "Windows installer builds still require verification."],
    repo: "", demo: "", screenshots: [],
  },
  {
    slug: "searchguru-ai", title: "SearchGuru AI", category: "AI Applications", status: "In development",
    summary: "An AI-powered SEO learning and digital marketing platform.",
    overview: "A platform aimed at helping people learn SEO and digital marketing with AI assistance.",
    architecture: "Add the technical architecture once verified.",
    stack: [],
    features: ["SEO chatbot", "SEO learning workflows", "Digital marketing assistance"],
    notes: ["Confirm each listed feature before publishing. Website analysis is left out until confirmed."],
    repo: "", demo: "", screenshots: [],
  },
  ...([
    ["ai-chatbots-agents", "AI Chatbots & Agents", "Agents & Chatbots", "Conversational AI and autonomous workflow experiments.", ["AI chatbot development", "LLM integration", "LangGraph experiments", "Agent architecture", "Workflow automation", "Prompt engineering"]],
    ["machine-learning", "Machine Learning", "Machine Learning", "Experiments in predictive modelling and computer vision.", ["Data preprocessing", "Model training", "Model evaluation", "Predictive models", "Computer vision experiments"]],
    ["trading-analytics", "Trading & Financial Analytics", "Finance", "Exploration of market data. Educational and experimental, not a trading system or financial advice.", ["Trading data analysis", "Time-series exploration", "Technical indicators", "SQL market data analysis", "Experimental forecasting", "Data visualization"]],
    ["sql-databases", "SQL & Database Projects", "Data & SQL", "Schema design, querying and reporting work.", ["SQL queries", "Schema design", "Joins and aggregations", "Data cleaning", "Reporting queries", "PostgreSQL"]],
  ] as [string, string, Category, string, string[]][]).map(([slug, title, category, summary, features]): Project => ({
    slug, title, category, status: "Experimental", summary, overview: summary,
    architecture: "Add details for each real project.", stack: [], features,
    notes: ["This is a focus area. Add individual projects when real information is available."],
    repo: "", demo: "", screenshots: [],
  })),
];

export const skills: [string, string[]][] = [
  ["Artificial Intelligence", ["Generative AI", "LLM integration", "AI agents", "Prompt engineering", "LangGraph"]],
  ["Machine Learning", ["Supervised learning", "Unsupervised learning", "Model evaluation", "Predictive analytics"]],
  ["Deep Learning & Vision", ["Neural networks", "CNN concepts", "Image processing", "Computer vision"]],
  ["Programming", ["Python", "JavaScript", "TypeScript", "SQL"]],
  ["Development", ["React", "Next.js", "FastAPI", "Electron", "REST APIs"]],
  ["Databases", ["PostgreSQL", "Supabase", "SQL query development", "Database design"]],
];

// Change status to "Experimental", "In development" or "Completed" as work happens.
export const lab: { title: string; text: string; status: Status }[] = [
  { title: "AI agent experiments", text: "Tool-using agents and multi-step workflows.", status: "Planned" },
  { title: "Machine learning demos", text: "Small, reproducible model demonstrations.", status: "Planned" },
  { title: "Computer vision", text: "Image processing and recognition experiments.", status: "Planned" },
  { title: "LLM workflows", text: "Prompting, retrieval and orchestration patterns.", status: "Planned" },
  { title: "Data analytics", text: "Exploratory analysis and visualization.", status: "Planned" },
  { title: "Technical articles", text: "Notes and write-ups. None published yet.", status: "Planned" },
];
