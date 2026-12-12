import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import SpotlightCard from "./SpotlightCard";

const groups = [
  {
    title: "AI & Generative AI",
    gradient: "from-fuchsia-400 to-purple-300",
    tags: [
      "Artificial Intelligence",
      "Large Language Models (LLMs)",
      "Generative AI",
      "Transformers",
      "Tokenization",
      "Embeddings",
      "Prompt Engineering",
      "Hugging Face",
      "Neural Networks",
      "TensorFlow",
    ],
  },
  {
    title: "RAG & AI Agents",
    gradient: "from-violet-400 to-indigo-300",
    tags: [
      "Retrieval-Augmented Generation (RAG)",
      "AI Agents",
      "LangChain",
      "LlamaIndex",
      "LangGraph",
      "Qdrant",
      "Vector Databases",
    ],
  },
  {
    title: "Machine Learning & Data Science",
    gradient: "from-cyan-400 to-blue-300",
    tags: [
      "Supervised Learning",
      "Unsupervised Learning",
      "Linear Regression",
      "Logistic Regression",
      "K-Means Clustering",
      "Naive Bayes",
      "Decision Trees",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "Matplotlib",
      "Seaborn",
      "Exploratory Data Analysis",
      "Feature Engineering",
      "Data Acquisition",
      "Data Storytelling",
      "Genetic Algorithms",
      "Search Algorithms",
      "Knowledge Representation",
      "Expert Systems",
    ],
  },
  {
    title: "Backend & Frontend Development",
    gradient: "from-purple-400 to-pink-300",
    tags: [
      "Python",
      "C#",
      "SQL",
      ".NET Core",
      "ASP.NET Core",
      "Web API",
      "ASP.NET Core MVC",
      "Entity Framework Core",
      "LINQ",
      "Dependency Injection",
      "Clean Architecture",
      "OOP",
      "React.js",
      "Angular",
      "Vite",
      "TailwindCSS",
    ],
  },
  {
    title: "DevOps & Cloud",
    gradient: "from-blue-400 to-cyan-300",
    tags: [
      "Docker",
      "Kubernetes",
      "Microsoft Azure",
      "Azure AKS",
      "AWS",
      "Linux",
      "Bash Scripting",
      "GitHub Actions",
      "Jenkins",
      "ArgoCD",
      "CI/CD",
      "Automation",
      "Container Orchestration",
      "Cloud Security",
      "Git",
      "GitHub",
    ],
  },
  {
    title: "Monitoring & Databases",
    gradient: "from-amber-300 to-orange-400",
    tags: [
      "Prometheus",
      "Grafana",
      "SQL Server",
      "MongoDB",
      "Database Schema Design",
      "SSMS",
      "TCP/IP",
      "DNS",
      "HTTP/HTTPS",
      "Swagger",
    ],
  },
];

const allTags = groups.flatMap((g) => g.tags);

const tagList = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.04,
      delayChildren: 0.2,
    },
  },
};

const tagItem = {
  hidden: {
    opacity: 0,
    scale: 0.8,
    y: 10,
  },
  show: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.4,
    },
  },
};

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 py-20">
      <SectionHeading
        index="01"
        eyebrow="Skills"
        title="Technical Skills"
        subtitle="Technologies and tools I use across AI engineering, machine learning, backend development, DevOps and cloud infrastructure."
      />

      <div className="grid gap-6 md:grid-cols-2">
        {groups.map(({ title, gradient, tags }, i) => (
          <Reveal
            key={title}
            delay={(i % 2) * 0.1}
            className="h-full"
          >
            <SpotlightCard className="group h-full p-6">
              {/* Category Heading */}
              <p
                className={`mb-5 bg-gradient-to-r ${gradient} bg-clip-text text-base font-semibold text-transparent`}
              >
                {title}
              </p>

              {/* Animated Skill Tags */}
              <motion.div
                variants={tagList}
                initial="hidden"
                whileInView="show"
                viewport={{
                  once: true,
                  margin: "-60px",
                }}
                className="flex flex-wrap gap-2"
              >
                {tags.map((tag) => (
                  <motion.span
                    key={tag}
                    variants={tagItem}
                    whileHover={{
                      scale: 1.08,
                      y: -2,
                    }}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 font-code text-xs text-gray-300 backdrop-blur-sm transition-colors hover:border-violet-400/60 hover:text-white"
                  >
                    {tag}
                  </motion.span>
                ))}
              </motion.div>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>

      {/* Scrolling Technology Ticker */}
      <Reveal delay={0.2} className="mask-fade-x mt-12 overflow-hidden">
        <div className="flex w-max animate-marquee gap-4 hover:[animation-play-state:paused]">
          {[...allTags, ...allTags].map((tag, i) => (
            <span
              key={`${tag}-${i}`}
              className="whitespace-nowrap rounded-full border border-white/10 bg-white/[0.03] px-5 py-2 font-code text-sm text-gray-400"
            >
              {tag}
            </span>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
