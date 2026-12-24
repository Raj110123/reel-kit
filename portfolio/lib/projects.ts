export type Project = {
  slug: string;
  name: string;
  line: string;       // one sentence for the home page
  proof: string;      // the detail that makes it stand out
  stack: string[];
  shot?: { src: string; alt: string; note: string };
  flow: string[];     // the path a request takes
  problem: string;
  built: string[];
  choices: { title: string; text: string }[];
  limits: string;
  live?: string;
  code?: string;
  codeNote?: string;
  liveNote?: string;
  team?: string;      // your part, when others built it with you
};

export const projects: Project[] = [
  {
    slug: "tripbuddy",
    name: "TripBuddy AI",
    line: "A travel planner where a supervisor sends each request only to the agents it needs, then waits for your approval.",
    proof: "If one tool fails, the other agents keep working.",
    stack: ["Python", "LangGraph", "MCP", "FastAPI", "PostgreSQL"],
    shot: { src: "/shots/tripbuddy.webp", alt: "The agents page, listing the supervisor, flight, hotel, weather, budget and itinerary agents", note: "The app's agents page. TripMate is its name inside the app." },
    flow: ["Your request", "Guardrail and supervisor", "Only the agents needed", "Draft itinerary", "Your approval", "Final plan"],
    problem: "Planning a trip means checking flights, hotels, weather and costs in separate places. One big AI prompt can try to do it all, but then it's hard to see which part went wrong.",
    built: [
      "A LangGraph workflow with a supervisor that blocks off-topic requests and picks from flight, hotel, weather and budget agents.",
      "Connections to 3 MCP servers, including a custom FastMCP weather server with typed tools, key checks and timeouts.",
      "An approval step that pauses the workflow. Progress is saved in PostgreSQL, so it can resume where it stopped.",
      "Live progress in the browser, so you can see which agent is working.",
    ],
    choices: [
      { title: "One broken tool can't stop a trip", text: "Each tool loads separately. If the weather service is down, that agent gives general seasonal advice and tells you to check the forecast." },
      { title: "A person decides", text: "The draft waits for approval or feedback before the final answer is written." },
      { title: "Rate limits are expected", text: "When the AI provider says to wait, the app reads how long, waits and tries again." },
    ],
    limits: "Flight data covers airports and live status. It doesn't promise ticket prices or seats.",
    code: "https://github.com/Raj110123/TripBuddy-AI-A-Multi-Agent-Travel-Planner-with-LangGraph",
  },
  {
    slug: "hiring-agent",
    name: "Hiring Agent",
    line: "Reads a resume, a job description and GitHub code, then gives interviewers questions backed by evidence.",
    proof: "119 automated tests, and every quote is checked against its source.",
    stack: ["Python", "LangGraph", "Pydantic", "pytest", "FastAPI", "Next.js"],
    shot: { src: "/shots/hiring-agent.webp", alt: "An interview brief with strong evidence, things to verify and questions to ask", note: "The built-in example. The student and company are made up." },
    flow: ["Resume, job and code", "Match claims to evidence", "Write questions", "Check the answers", "Interview brief"],
    problem: "Interviewers have little time to prepare. They can miss a strong project, or miss that a claim on a resume has nothing behind it.",
    built: [
      "A LangGraph pipeline that reads the resume, job description and code at the same time, then labels each claim: shown, partly shown, not found or not checked.",
      "Python checks that every quote really exists in the source. Invented quotes are rejected.",
      "A second AI pass that follows each suggested answer through the code before an interviewer sees it.",
      "A FastAPI and Next.js app that shows live progress while a brief is being made.",
    ],
    choices: [
      { title: "Clues, not verdicts", text: "It suggests what to ask. It never says hire or reject, and it gives no overall score." },
      { title: "Student code is read, never run", text: "The code is untrusted, and so is any instruction hidden inside it." },
      { title: "Tests without a live AI", text: "Stand-in replies test the agents, the API and the failures, so the tests are fast and repeatable." },
    ],
    limits: "The answer check can still miss mistakes. In small tests it wrongly approved a claim about a library setting, so the brief warns interviewers about this.",
    codeNote: "The code is private. Ask me for a walkthrough.",
  },
  {
    slug: "black-store",
    name: "BLACK store",
    line: "A live Shopify store for a leather brand, taken from concept to launch as a freelance project.",
    proof: "Includes a custom order-tracking API that runs without a server to look after.",
    stack: ["Shopify", "GraphQL Admin API", "REST", "OAuth", "Cloudflare Workers"],
    shot: { src: "/shots/black-store.webp", alt: "The BLACK store home page with a leather wallet and a Track Your Order link", note: "The live store. Track Your Order is in the main menu." },
    flow: ["Customer", "Order-tracking API", "Shopify Admin API", "Order status"],
    problem: "A new direct-to-customer leather brand needed a working store: products, payments, fulfilment and a way to follow an order.",
    built: [
      "The store itself, from concept to launch.",
      "Payment and fulfilment systems, connected and working together.",
      "An order-tracking API on Cloudflare Workers that uses Shopify's Admin API and OAuth.",
    ],
    choices: [
      { title: "Serverless tracking", text: "The API runs on Cloudflare Workers, so there's no server to maintain for a small store." },
      { title: "Shopify for the core", text: "Shopify runs products and checkout. Custom code covers only what the store needed on top." },
    ],
    limits: "This is client work, so the code isn't public.",
    live: "https://jsaessentials.com",
  },
  {
    slug: "barber-finder",
    name: "Barber Finder",
    line: "Search by haircut, not by salon, and see barbers' photos confirmed by real customers.",
    proof: "A photo counts only after the customer confirms it and the place or time checks out.",
    stack: ["Next.js", "TypeScript", "Supabase", "PostGIS", "Tailwind CSS"],
    shot: { src: "/shots/barber-finder.webp", alt: "The Barber Finder home page with a haircut search box", note: "Early version. Barbers, shops and reviews are sample data." },
    flow: ["Barber uploads a cut", "One-time link", "Customer confirms", "Place and time check", "Verified photo"],
    problem: "A salon can have great reviews, but nobody tells you which barber is good at the cut you want.",
    built: [
      "Search across 18 haircut styles, with nearby barbers sorted by their rating for that style.",
      "Barber profiles that keep their portfolio when the barber changes shops.",
      "Photo checks using a one-time customer link, sent through the barber's own WhatsApp.",
      "Database access rules that control who can read and change each record.",
    ],
    choices: [
      { title: "Fair rankings", text: "One 5-star review shouldn't beat fifty that average 4.9. Scores start near the overall average and move as reviews come in." },
      { title: "Proof without tracking", text: "The customer's location is checked once and never saved. Phone numbers are stored only as a one-way hash and the last two digits." },
      { title: "The barber is the profile", text: "People follow a good barber, not a shop, so the data is built around the barber." },
    ],
    limits: "It's an early version set in Mumbai, and it has no real barbers yet.",
    live: "https://barber-finder-iota.vercel.app",
    code: "https://github.com/Raj110123/barberFinder",
  },
  {
    slug: "interviewai",
    name: "InterviewAI",
    line: "A mock interview app that asks questions based on your resume, listens to your answers and scores each one.",
    proof: "Asks 15 questions: 3 on soft skills and 12 technical.",
    stack: ["Next.js", "TypeScript", "MongoDB", "Gemini API", "Web Speech API"],
    shot: { src: "/shots/interviewai.webp", alt: "The InterviewAI home page with a Practice Now button", note: "The app's home page." },
    flow: ["Job role and resume", "15 questions", "Speak your answer", "Edit the transcript", "Score and feedback"],
    problem: "Reading interview questions isn't the same as answering them out loud. Most students get little feedback before the real interview.",
    built: [
      "Questions made for the job role, tech stack and resume.",
      "Voice answers turned into text in the browser, which you can correct before they're scored.",
      "A score and separate technical and communication feedback for every answer.",
      "Accounts and a dashboard with past interviews and results.",
    ],
    choices: [
      { title: "Questions about your own work", text: "With a resume, at least 6 of the 12 technical questions must mention something from it, such as a project by name." },
      { title: "The same marking guide each time", text: "The AI is told to weigh technical accuracy at 40%, communication at 30%, problem-solving at 20% and best practices at 10%." },
      { title: "Fix the transcript first", text: "Speech recognition makes mistakes, so you can edit the text before it's judged." },
    ],
    limits: "Scores come from an AI, so treat them as practice feedback. Voice input depends on browser support.",
    code: "https://github.com/Raj110123/Multi-Agent-Interview-System-complete",
  },
  {
    slug: "edutrace",
    name: "EduTrace AI",
    line: "Turns YouTube lectures into transcripts, summaries and quizzes, with a chat for doubts.",
    proof: "Team project. I built the audio and transcription pipeline and the doubt-solver chat.",
    team: "I built the audio extraction and transcription pipeline and the first doubt-solver chat, and worked on the classroom pages. My teammates built much of the rest.",
    stack: ["Next.js", "Node.js", "Express", "MongoDB", "n8n"],
    shot: { src: "/shots/edutrace.webp", alt: "The EduTrace AI home page: turn any lecture into interactive intelligence", note: "The live site's home page." },
    flow: ["YouTube link", "Extract audio", "Transcribe", "Summary and quiz", "Ask doubts"],
    problem: "Watching a lecture is passive. It's easy to finish a video without knowing what you missed.",
    built: [
      "A pipeline that takes a YouTube link, extracts the audio, uploads it and sends it for transcription.",
      "The doubt-solver page and its chat interface.",
      "Clear errors for each step, so a failed upload and a failed transcription don't look the same.",
    ],
    choices: [
      { title: "Separate steps", text: "Extracting, uploading and transcribing are separate services, so each can be fixed or replaced alone." },
      { title: "Clean up after each run", text: "The audio file on the server is deleted once it has been sent." },
    ],
    limits: "Transcripts and quizzes depend on outside services, so they can be slow or unavailable.",
    live: "https://edutrace-ai.onrender.com/",
    liveNote: "Free hosting, so it can take a minute to start.",
    code: "https://github.com/Raj110123/EduTrace-AI",
  },
];

export const more = [
  { name: "AgentWriter-AI", text: "Researches a topic, plans an article and writes its sections with parallel agents.", stack: "LangGraph, FastAPI, PostgreSQL", code: "https://github.com/Raj110123/AgentWriter-AI" },
  { name: "AnomalyGPT", text: "Answers from your own files, the web, a calculator and saved memories.", stack: "LangGraph, Chroma, FastAPI", code: "https://github.com/Raj110123/AnomalyGPT" },
  { name: "Agentic Chatbot", text: "PDF chat with human-approved actions, deployed to AWS EC2 by GitHub Actions.", stack: "LangGraph, FAISS, Docker", code: "https://github.com/Raj110123/Agentic-Chatbot-using-LangGraph" },
  { name: "ResearcherAgent", text: "Searches the web, reads sources, writes a report and critiques it.", stack: "LangChain, Gemini, Streamlit", code: "https://github.com/Raj110123/Langchain-MultiAgent-Reserarch-System", live: "https://multiagent-reserarch-system.onrender.com/" },
];
