import React from "react";
import { User, Terminal, Code, Cpu } from "lucide-react";
import { mainIntro } from "../data/portfolioData";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="py-24 relative bg-transparent">
      {/* Subtle details */}
      <div className="absolute top-[30%] right-[5%] w-[200px] h-[200px] rounded-full bg-accent-violet/5 blur-[80px] pointer-events-none" />

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-left mb-16">
          <h2 className="text-xs font-bold tracking-widest text-accent-indigo uppercase mb-2">01 / Profile</h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-white">About Me</h3>
          <div className="h-[1px] w-20 bg-accent-indigo mt-4" />
        </div>

        {/* Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Narrative */}
          <div className="lg:col-span-7 space-y-6 text-neutral-300 font-light leading-relaxed text-sm sm:text-base">
            <p>
              I am a <span className="text-white font-medium">Senior Software Engineer</span> specializing in the architecture, deployment, and optimization of enterprise-grade software. I operate as a <span className="text-white font-medium">Unified Engineer</span>—a philosophy of software engineering where a developer owns the entire lifecycle of a feature: from responsive React frontends and Spring Boot microservices to database schemas, testing, containerization, and production release pipelines.
            </p>
            <p>
              My academic foundation in Mathematics, Physics, and Education helped shape my analytical mindset. Driven by a deep interest in software systems, I completed my <span className="text-white font-medium">Master of Computer Applications (MCA)</span> at Vivekananda Institute of Professional Studies, graduating with a <span className="text-white font-medium">CGPA of 9.41</span>.
            </p>
            <p>
              Currently at <span className="text-white font-medium">UKG (Ultimate Kronos Group)</span>, I am developing generative AI solutions that leverage natural language to query and extract complex human capital management (HCM) and workforce management reports. My work involves designing autonomous agent networks, prompt routing layers, and SQL-compiler fallback mechanisms that make AI reporting dependable and safe at enterprise scales.
            </p>
          </div>

          {/* Key pillars */}
          <div className="lg:col-span-5 grid grid-cols-1 gap-6">
            <motion.div
              whileHover={{ y: -4 }}
              className="p-6 rounded-2xl glass-panel border-white/5 bg-white/[0.01]"
            >
              <div className="flex items-center space-x-4 mb-3">
                <Terminal className="h-5 w-5 text-accent-indigo" />
                <h4 className="text-sm font-semibold text-white">Unified Engineering</h4>
              </div>
              <p className="text-xs text-neutral-400 leading-relaxed font-light">
                Owning front-to-back delivery. Building frontend components, robust API models, caching strategies, and CI/CD pipelines as a single stream.
              </p>
            </motion.div>

            <motion.div
              whileHover={{ y: -4 }}
              className="p-6 rounded-2xl glass-panel border-white/5 bg-white/[0.01]"
            >
              <div className="flex items-center space-x-4 mb-3">
                <Cpu className="h-5 w-5 text-accent-teal" />
                <h4 className="text-sm font-semibold text-white">Generative AI Core</h4>
              </div>
              <p className="text-xs text-neutral-400 leading-relaxed font-light">
                Implementing multi-agent systems, Text-to-SQL logic, RAG pipelines, and verification chains (LLM-as-a-Judge) to deliver reliable, multi-tenant AI.
              </p>
            </motion.div>

            <motion.div
              whileHover={{ y: -4 }}
              className="p-6 rounded-2xl glass-panel border-white/5 bg-white/[0.01]"
            >
              <div className="flex items-center space-x-4 mb-3">
                <Code className="h-5 w-5 text-accent-violet" />
                <h4 className="text-sm font-semibold text-white">High Efficiency Systems</h4>
              </div>
              <p className="text-xs text-neutral-400 leading-relaxed font-light">
                Transitioning monoliths to event-driven microservices (Kafka, Redis, Spring Boot), optimizing queries, and engineering APIs (GraphQL/REST).
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
