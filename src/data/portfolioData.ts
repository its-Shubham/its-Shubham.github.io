export interface Skill {
  name: string;
  level: string;
}

export interface SkillCategory {
  title: string;
  skills: Skill[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  startDate?: string;
  endDate?: string;
  highlights: string[];
  techStack: string[];
}

export interface AIExpertiseItem {
  title: string;
  description: string;
  details: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  overview: string;
  architecture: string;
  technologies: string[];
  challenges: string;
  impact: string;
  githubUrl?: string;
  liveUrl?: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  credentialUrl?: string;
}

export const socialLinks = {
  github: "https://github.com/its-Shubham",
  linkedin: "https://www.linkedin.com/in/its-shubham",
  twitter: "https://twitter.com/its__Shubham_",
  codechef: "https://www.codechef.com/users/slick_ss",
  email: "shubhamsharmadob@gmail.com",
};

export const mainIntro = {
  name: "Shubham Sharma",
  title: "Senior Unified Engineer & AI Engineer",
  company: "UKG",
  location: "Gurugram, India",
  summary: "Senior Software Engineer and Unified Developer architecting high-performance web applications, backend microservices, and production-ready Agentic AI systems. Experienced in end-to-end product engineering, from frontend UI implementation and API design to DevOps automation, database tuning, and cost-efficient LLM orchestration.",
};

export const aiExpertise: AIExpertiseItem[] = [
  {
    title: "Agentic AI & Orchestration",
    description: "Designing autonomous multi-agent networks that execute multi-step reasoning, tool usage, and database query generation.",
    details: [
      "Built intent routing classifiers to direct natural language queries to specialized database agents.",
      "Implemented state machine flows to handle fallback loops, self-correction, and human-in-the-loop workflows.",
      "Optimized LLM context size and tokens by orchestrating structured function calling."
    ]
  },
  {
    title: "Production RAG Systems",
    description: "Developing robust Retrieval-Augmented Generation workflows querying structured enterprise databases and unstructured documentation.",
    details: [
      "Engineered text-to-SQL agents capable of translating ambiguous user queries into valid, high-efficiency SQL queries.",
      "Integrated metadata filtering, query expansion, and hybrid search methods to improve recall.",
      "Secured multi-tenant data privacy at the vector and SQL retrieval levels."
    ]
  },
  {
    title: "LLM Evaluation & Reliability",
    description: "Implementing continuous validation mechanisms to ensure LLM safety, accuracy, and adherence to business logic.",
    details: [
      "Established automated testing using LLM-as-a-Judge frameworks to evaluate answer correctness and hallucination rates.",
      "Designed semantic diffing metrics to validate generated tables and charts against actual database datasets.",
      "Reduced system-wide latency by 35% through semantic caching of frequent analytical queries."
    ]
  },
  {
    title: "Performance & Cost Optimization",
    description: "Tuning model selection, prompt prompts, and pipelines to control operational costs without degrading user experience.",
    details: [
      "Designed dynamic model routing to send simple questions to smaller, cost-effective models and complex queries to larger models.",
      "Reduced API token cost by 40% using prompt optimization and compression.",
      "Implemented prompt token tracking, rate limiting, and system metrics dashboards."
    ]
  }
];

export const experienceData: ExperienceItem[] = [
  {
    role: "Senior Software Engineer (Unified Engineer)",
    company: "UKG",
    location: "Gurugram, India",
    period: "Dec 2024 - Present",
    startDate: "2024-12-01",
    highlights: [
      "Architected and implemented a natural language interface that generates workforce reports (charts, summaries, tables, insights) from English queries.",
      "Unified frontend, backend, deployment, testing, and devops processes, boosting velocity and reducing release bottlenecks.",
      "Optimized production LLM pipelines, reducing latency by 35% using caching layers and fine-tuning prompt contexts.",
      "Implemented 'LLM-as-a-Judge' evaluation frameworks to monitor query reliability, security compliance, and SQL generation correctness."
    ],
    techStack: ["React", "TypeScript", "Tailwind CSS", "Python", "Java", "LLMs", "RAG", "Agentic AI", "AWS", "Docker", "CI/CD"]
  },
  {
    role: "Software Developer",
    company: "HostBooks Limited",
    location: "Gurugram, India",
    period: "Nov 2023 - Dec 2024",
    startDate: "2023-11-01",
    endDate: "2024-12-01",
    highlights: [
      "Transitioned a monolithic ERP system into a scalable microservices architecture, improving system scalability and reducing response times by 40%.",
      "Integrated Redis caching for high-frequency lookup data, resulting in a 25% reduction in primary database CPU load.",
      "Delivered over 50 client-customized modules for small and medium-scale enterprise management, leveraging Java, Spring Boot, and Angular.",
      "Engineered real-time asynchronous data pipelines utilizing Apache Kafka and reduced UI query latencies using GraphQL.",
      "Built automated CI/CD pipelines, decreasing deployment times by 20% and improving testing reliability."
    ],
    techStack: ["Java", "Spring Boot", "Microservices", "Angular", "Kafka", "GraphQL", "Redis", "MySQL", "Docker", "CI/CD"]
  },
  {
    role: "Software Developer",
    company: "Austere Systems Private Limited",
    location: "Gurugram, India",
    period: "Oct 2022 - Nov 2023",
    startDate: "2022-10-01",
    endDate: "2023-11-01",
    highlights: [
      "Developed the Java Spring Boot backend for Monte Carlo's Vendor Portal, achieving 30% operational efficiency gains via SAP integration.",
      "Built data synchronization scripts between MS SQL and Oracle databases for Indian Oil projects, reducing cross-db mismatch errors by 40%.",
      "Managed client interactions and release pipelines directly, ensuring seamless hotfixes and high customer satisfaction.",
      "Automated custom web scraping and analytics pipelines, helping target audiences increase physician engagement by 20%."
    ],
    techStack: ["Java", "Spring Boot", "RESTful APIs", "MS SQL", "Oracle SQL", "JavaScript", "Python", "Jenkins", "Git"]
  }
];

export const skillCategories: SkillCategory[] = [
  {
    title: "Languages",
    skills: [
      { name: "Java", level: "Expert" },
      { name: "TypeScript", level: "Expert" },
      { name: "JavaScript", level: "Expert" },
      { name: "Go", level: "Intermediate" },
      { name: "Python", level: "Advanced" },
      { name: "SQL", level: "Expert" }
    ]
  },
  {
    title: "Frameworks & Frontend",
    skills: [
      { name: "Spring Boot", level: "Expert" },
      { name: "React", level: "Expert" },
      { name: "Angular", level: "Advanced" },
      { name: "Tailwind CSS", level: "Expert" },
      { name: "GraphQL", level: "Advanced" },
      { name: "Next.js", level: "Intermediate" }
    ]
  },
  {
    title: "Databases, Caching & Queues",
    skills: [
      { name: "Redis", level: "Advanced" },
      { name: "Kafka", level: "Advanced" },
      { name: "MySQL", level: "Expert" },
      { name: "MongoDB", level: "Advanced" },
      { name: "MS SQL / Oracle", level: "Advanced" }
    ]
  },
  {
    title: "AI & Vector Search",
    skills: [
      { name: "RAG & LLMs", level: "Expert" },
      { name: "Agentic Workflows", level: "Advanced" },
      { name: "Prompt Engineering", level: "Expert" },
      { name: "VectorDB (Chroma/Pinecone)", level: "Advanced" },
      { name: "LLM Orchestration (LangChain)", level: "Advanced" }
    ]
  },
  {
    title: "DevOps & Infrastructure",
    skills: [
      { name: "Docker", level: "Advanced" },
      { name: "AWS", level: "Advanced" },
      { name: "CI/CD & Jenkins", level: "Advanced" },
      { name: "Linux / Shell", level: "Advanced" },
      { name: "Git", level: "Expert" }
    ]
  }
];

export const projectsData: ProjectItem[] = [
  {
    id: "omnidoc",
    title: "OmniDoc",
    tagline: "Autonomous Codebase Documentation & Git Sync",
    overview: "A developer tool SaaS that listens to Git webhooks, parses codebase ASTs, and uses an LLM to generate and maintain a visual documentation hub and dynamic API flowcharts in real-time.",
    architecture: "Built with a Java Spring Boot backend for queue management, Go-based file diff workers, and a React + TypeScript frontend documentation portal. Generates visual schema relations and code flow diagrams dynamically.",
    technologies: ["Java", "Spring Boot", "Go", "React", "TypeScript", "LangChain", "Docker"],
    challenges: "Context window bloat when analyzing massive codebase commits.",
    impact: "Implemented dependency-graph parsers to track and document only modified files and their immediate code relations, reducing token consumption by 55%."
  },
  {
    id: "nexusmind",
    title: "NexusMind",
    tagline: "Semantic Knowledge Canvas & Graph RAG",
    overview: "An interactive brainstorming board where notes, bookmarks, and PDFs are mapped semantically by an LLM and structured into a chat-compatible knowledge graph.",
    architecture: "Designed with a Go backend for node concurrency, Python for vector embeddings (Pinecone), and React Flow for infinite canvas rendering. An LLM agent synthesizes semantic links between notes automatically.",
    technologies: ["Go", "Python", "React Flow", "Pinecone", "ChromaDB", "Redis", "TypeScript"],
    challenges: "Slow Graph RAG lookup latency during highly linked note queries.",
    impact: "Designed a localized sub-graph caching layer in Redis, fetching semantically cached node associations and resolving queries 45% faster."
  },
  {
    id: "sentinelai",
    title: "SentinelAI",
    tagline: "Ultra-Low Latency Prompt Firewall & API Gateway",
    overview: "A security reverse-proxy that intercepts prompts to block injections, jailbreaks, and PII leaks, and sanitizes LLM responses in real-time.",
    architecture: "Developed as a high-throughput proxy gateway in Go, utilizing a Redis semantic cache for blocklists and localized similarity search pipelines to check inputs against vector attack signatures.",
    technologies: ["Go", "Redis", "SentenceTransformers", "Docker", "gRPC", "API Gateway"],
    challenges: "Interrogating every prompt while maintaining low-latency proxy responses under 50ms.",
    impact: "Implemented a multi-stage classification pipeline (regex, lightweight local embeddings, and fallback agents) maintaining a 30ms proxy latency overhead."
  }
];

export const certificationsData: CertificationItem[] = [
  { title: "Programming in Java", issuer: "IIT Kharagpur" },
  { title: "Programming in C", issuer: "IIT Kanpur" },
  { title: "Cloud Computing", issuer: "IIT Kharagpur" },
  { title: "Software Engineering", issuer: "IIT Kharagpur" }
];
