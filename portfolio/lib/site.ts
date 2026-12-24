// Everything about you lives in this folder. Edit here, not in the pages.

const host = process.env.NEXT_PUBLIC_SITE_URL ?? process.env.VERCEL_PROJECT_PRODUCTION_URL ?? "http://localhost:3000";

export const site = {
  url: host.startsWith("http") ? host : `https://${host}`,
  name: "Raj Rizvi",
  title: "Raj Rizvi, AI agent and backend developer",
  description:
    "BTech IT graduate (2026) in Mumbai who builds AI agents in Python with LangGraph and MCP. Projects, experience and resume.",
  email: "rajrizvi734@gmail.com",
  github: "https://github.com/Raj110123",
  linkedin: "https://www.linkedin.com/in/raj-rizvi-218167227",
  resume: "/Raj-Rizvi-Resume.pdf",
};

export const jobs = [
  {
    role: "Freelance Shopify Developer",
    place: "BLACK, a D2C leather brand",
    when: "Nov 2026 – Dec 2026",
    points: [
      "Took the store from concept to launch, including payment and fulfilment systems.",
      "Built a serverless order-tracking API on Cloudflare Workers.",
    ],
  },
  {
    role: "Fintech Intern",
    place: "Ratnaafin Capital, Ahmedabad",
    when: "Jun 2025 – Aug 2025",
    points: [
      "Built 2 loan products end to end on Frappe/ERPNext: workflows, database schemas and API endpoints.",
      "Connected third-party REST APIs and OCR pipelines in Python to automate document intake.",
    ],
  },
];

export const education = {
  degree: "BTech in Information Technology",
  school: "Dwarkadas J. Sanghvi College of Engineering",
  when: "2022 – 2026",
  score: "9.1/10",
};

export const wins = [
  { result: "2nd Runner-up", event: "HackVerse 2.0 at WIET, 2025", field: "120 teams" },
  { result: "Top 6", event: "Loop 1.0 Hackathon, 2025", field: "50 teams" },
  { result: "Top 10", event: "Code Automata Hackathon, 2024", field: "600+ teams" },
  { result: "400+ solved", event: "DSA problems", field: "LeetCode and HackerRank" },
];

export const skills = [
  { group: "Agents and LLMs", items: "LangGraph, LangChain, MCP (FastMCP), tool calling, structured outputs, human-in-the-loop" },
  { group: "RAG and vector databases", items: "Chroma, FAISS, Gemini embeddings, document ingestion, chunking, similarity search" },
  { group: "Languages", items: "Python, SQL, TypeScript, JavaScript, Java, C, C++" },
  { group: "Backend and data", items: "FastAPI, Django REST Framework, Node.js, REST, GraphQL, OAuth, PostgreSQL, MongoDB" },
  { group: "Testing and DevOps", items: "pytest, Postman, Selenium, Git, GitHub Actions, Docker, AWS, Linux" },
  { group: "Foundations", items: "DSA, OOP, design patterns, system design, PyTorch, TensorFlow, scikit-learn" },
];
