import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import SpotlightCard from "./SpotlightCard";

const projects = [
  // AI & GENERATIVE AI PROJECTS
  {
    icon: "🎙️",
    name: "MediVoice AI - Multilingual Healthcare Voice Agent",
    desc: "Designed a multilingual healthcare voice agent supporting Urdu, English, and mixed speech with voice activity detection, speech-to-text, follow-up questions, and editable clinician summaries. Designed a RAG pipeline with cited medical information and safety controls.",
    stack: ["Python", "Whisper", "LangGraph", "RAG", "BGE-M3", "Qdrant", "FastAPI"],
  },
  {
    icon: "🩺",
    name: "HealthLens AI - Medical Report Analyzer",
    desc: "Designed a document AI pipeline to extract test names, values, units, and reference ranges from PDF and image-based medical reports using OCR and structured LLM output. Includes source traceability, low-confidence field confirmation, and prompt-injection defenses.",
    stack: ["Python", "PaddleOCR", "Vision-Language Models", "RAG", "Qdrant", "FastAPI"],
  },
  {
    icon: "🥗",
    name: "NutriCare AI - Personalized Nutrition Assistant",
    desc: "Designed an LLM-powered nutrition assistant with a hybrid rules and ranking engine for personalized meal planning, culturally relevant food recommendations, substitutions, and shopping lists. Includes deterministic allergy validation and reliable nutrient calculations.",
    stack: ["Python", "Qwen/Llama", "RAG", "Pydantic", "OR-Tools", "FastAPI"],
  },
  {
    icon: "🚀",
    name: "CareerPilot AI - AI-Powered Job Matching & Application Agent",
    desc: "Built a full-stack AI career agent that parses resumes, recommends relevant jobs with matching explanations, and submits applications only after candidate approval. Implemented secure multi-role access, consent-gated AI, data export and deletion, and automated end-to-end testing.",
    stack: ["AI", "Resume Parsing", "Argon2id", "CSRF Protection", "Docker", "Playwright"],
  },

  // DATA SCIENCE & MACHINE LEARNING
  {
    icon: "📈",
    name: "Financial Transaction Analysis & Prediction System",
    desc: "Developed an end-to-end data science pipeline using 541K retail transactions with non-destructive data cleaning, leakage-safe feature engineering, and statistical testing. Built four ML models for sales forecasting, product demand forecasting, K-Means customer segmentation, and anomaly detection.",
    stack: ["Python", "Pandas", "Scikit-learn", "XGBoost", "Statsmodels", "Streamlit", "Plotly"],
  },

  // BACKEND DEVELOPMENT
  {
    icon: "🧑‍💼",
    name: "Employee Management Web API",
    desc: "Developed a RESTful backend API with CRUD operations, employee management functionality, and Swagger integration for API testing and documentation.",
    stack: [".NET Web API", "ASP.NET", "Swagger", "CRUD API"],
  },
  {
    icon: "📦",
    name: "Smart Inventory and Warehouse Management System",
    desc: "Developed a secure inventory management system featuring JWT authentication, role-based authorization, product and warehouse management, supplier tracking, order processing, and automated stock monitoring.",
    stack: ["ASP.NET", "C#", "SQL Server", "Web API", "JWT Authentication"],
  },
  {
    icon: "🧠",
    name: "AI Code Analyzer",
    desc: "Developed an AI-powered code analysis platform featuring secure multi-user repository management, automated static code analysis, and project health insights using Roslyn.",
    stack: ["ASP.NET Core", "C#", "SQL Server", "Roslyn", "AI", "Session Authentication"],
  },

  // OTHER DEVELOPMENT PROJECTS
  {
    icon: "🤖",
    name: "Arduino Obstacle Avoiding Robot",
    desc: "Designed and developed an autonomous robotic car using Arduino, sensors, and motors to detect obstacles and automatically navigate alternative paths.",
    stack: ["Arduino UNO", "Motors", "Sensors"],
  },
  {
    icon: "🎓",
    name: "Campus Event Management",
    desc: "Developed a web-based campus event management application with a modern React interface and Node.js backend for organizing and managing events.",
    stack: ["React", "Node", "MongoDB"],
  },
  {
    icon: "📅",
    name: "Event Management System",
    desc: "Created a Java-based desktop application for event scheduling and planning, featuring a graphical user interface and SQL Server database integration.",
    stack: ["Java", "SQL Server"],
  },
  {
    icon: "🏨",
    name: "Hotel Management System",
    desc: "Developed a hotel management application using Java and object-oriented programming concepts to manage essential hotel operations efficiently.",
    stack: ["Java", "MS Access"],
  },
  {
    icon: "💰",
    name: "Finance Manager App",
    desc: "Built a mobile finance management application using Flutter and Firebase to track expenses, organize financial records, and generate analytical reports.",
    stack: ["Flutter", "Firebase"],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-24 py-20">
      <SectionHeading
        index="03"
        eyebrow="Projects"
        title="Projects"
        subtitle="A collection of projects across AI engineering, generative AI, machine learning, backend development, cloud, mobile, and embedded systems."
      />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map(({ icon, name, desc, stack }, i) => (
          <Reveal
            key={name}
            delay={(i % 3) * 0.1}
            className="h-full"
          >
            <SpotlightCard className="group relative flex h-full flex-col p-6">

              {/* Project Icon */}
              <div className="mb-4 grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/5 text-xl transition duration-300 group-hover:rotate-6 group-hover:scale-110">
                {icon}
              </div>

              {/* Project Title */}
              <p className="mb-2 text-base font-semibold">
                {name}
              </p>

              {/* Project Description */}
              <p className="mb-5 flex-grow text-sm leading-relaxed text-gray-400 transition group-hover:text-gray-300">
                {desc}
              </p>

              {/* Technology Stack */}
              <div className="mt-auto flex flex-wrap gap-2">
                {stack.map((s) => (
                  <span
                    key={s}
                    className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 font-code text-[11px] text-gray-300 transition group-hover:border-violet-400/40"
                  >
                    {s}
                  </span>
                ))}
              </div>

              {/* Bottom Accent Line */}
              <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-violet-500 to-cyan-400 transition-all duration-500 group-hover:w-full" />

            </SpotlightCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
