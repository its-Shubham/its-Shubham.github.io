import React, { useState } from "react";
import { MessageSquare, Network, FileCode, CheckCircle2, ShieldCheck, PieChart, RefreshCw, Cpu } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface ArchStep {
  number: string;
  title: string;
  icon: React.ReactNode;
  shortDesc: string;
  challenge: string;
  solution: string;
  technologies: string[];
}

export default function Architecture() {
  const [activeStep, setActiveStep] = useState<number>(0);

  const steps: ArchStep[] = [
    {
      number: "01",
      title: "Natural Language Input",
      icon: <MessageSquare className="h-5 w-5" />,
      shortDesc: "User prompts the system in plain English (e.g., 'Compare overtime hours by region for last quarter').",
      challenge: "Handling slang, ambiguous timelines ('last quarter' vs 'calendar quarter'), and safety/prompt injections.",
      solution: "Implemented pre-parsing guardrails and date-normalization heuristics using localized user session context before feeding the query to models.",
      technologies: ["React", "TypeScript", "Locale Context Resolver"]
    },
    {
      number: "02",
      title: "Intent Classifier & Router",
      icon: <Network className="h-5 w-5" />,
      shortDesc: "Classifies prompt category (DB analytics, document search, or greeting) to invoke correct tools.",
      challenge: "Model latency during routing. Heavy LLM routers slowed response time down by 2+ seconds.",
      solution: "Designed a hybrid router: a fast classifier model for basic intents, falling back to a structured-output LLM agent only for highly complex prompts.",
      technologies: ["OpenAI API", "Structured Tool Calling", "Fast Classifier Router"]
    },
    {
      number: "03",
      title: "Dynamic Schema Resolver",
      icon: <Cpu className="h-5 w-5" />,
      shortDesc: "Fetches table definitions and structures relevant only to the user's intent.",
      challenge: "Exceeding LLM context windows and wasting input tokens by loading thousands of multi-tenant table columns.",
      solution: "Created an in-memory vector index of database metadata. The schema agent retrieves only top-matching tables (e.g., shifts, timesheets) to construct the context prompt.",
      technologies: ["Redis", "Vector Embeddings", "Metadata Schema Index"]
    },
    {
      number: "04",
      title: "SQL Generator (LLM)",
      icon: <FileCode className="h-5 w-5" />,
      shortDesc: "Generates multi-table SQL queries joining workforce metrics with organization metadata.",
      challenge: "Hallucinating wrong column names or generating inefficient Cartesian joins on large datasets.",
      solution: "Engineered strict prompt templates with detailed primary/foreign key mappings and schema comments. Restrained syntax generation using few-shot example sets.",
      technologies: ["Prompt Engineering", "Few-Shot Prompting", "SQL Syntax Validation"]
    },
    {
      number: "05",
      title: "Self-Correction Compiler Loop",
      icon: <RefreshCw className="h-5 w-5" />,
      shortDesc: "Validates the generated SQL in a secure parser before actual database execution.",
      challenge: "Minor syntax errors (e.g., missing semicolons, unmatched parentheses) causing DB driver crashes.",
      solution: "Created an autonomous evaluation loop. If SQL parsing fails or database sandbox throws a syntax error, the compiler agent passes the error log back to the generator to self-heal the SQL automatically.",
      technologies: ["Java", "SQL Parser Compiler", "Self-Correction Loop"]
    },
    {
      number: "06",
      title: "Secure Query Execution",
      icon: <ShieldCheck className="h-5 w-5" />,
      shortDesc: "Executes the compiled SQL on multi-tenant databases with strict security filters.",
      challenge: "Preventing cross-tenant data leaks and SQL injection vulnerabilities from dynamic code execution.",
      solution: "Enforced parameterized runtime isolation. The system intercepts the SQL and dynamically injects tenant security variables (`tenant_id`, `org_unit`) at the JDBC connection layer.",
      technologies: ["Java Spring Boot", "Multi-Tenant JDBC Filters", "Row-Level Security"]
    },
    {
      number: "07",
      title: "Insight & Chart Composer",
      icon: <PieChart className="h-5 w-5" />,
      shortDesc: "Summarizes the dataset, detects trend anomalies, and determines the best visual display type.",
      challenge: "Deciding whether to render a line chart, bar chart, or data summary dynamically based on SQL outputs.",
      solution: "Developed JSON schemas for structured model responses. The model outputs data summaries, written insights, and chart configs (types, axes, labels) conforming to a strict spec.",
      technologies: ["JSON Schema Formatting", "Data Summarization Agent", "Chart.js Specs"]
    },
    {
      number: "08",
      title: "Responsive Dashboard Render",
      icon: <CheckCircle2 className="h-5 w-5" />,
      shortDesc: "Draws charts, data tables, and bulleted insight summaries in the user's web interface.",
      challenge: "Handling very large datasets on the frontend without lagging scroll or rendering bugs.",
      solution: "Implemented virtualization layers for data tables, lazy-loaded charts, and added smooth CSS layout entries.",
      technologies: ["React", "Tailwind CSS", "Data Virtualization", "Framer Motion"]
    }
  ];

  return (
    <section id="architecture" className="py-24 relative bg-[#07070a] border-y border-white/5">
      {/* Background elements */}
      <div className="absolute top-[40%] right-[10%] w-[350px] h-[350px] rounded-full bg-accent-indigo/5 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[20%] left-[10%] w-[300px] h-[300px] rounded-full bg-accent-teal/5 blur-[90px] pointer-events-none" />

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-left mb-16">
          <h2 className="text-xs font-bold tracking-widest text-accent-violet uppercase mb-2">03 / Systems</h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-white">System Architecture Highlights</h3>
          <p className="text-sm text-neutral-400 mt-2 font-light">
            Interactive breakdown of the production-grade Text-to-SQL Agentic RAG pipeline I architected.
          </p>
          <div className="h-[1px] w-20 bg-accent-violet mt-4" />
        </div>

        {/* Visual Map Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Timeline Node Selector */}
          <div className="lg:col-span-5 flex flex-col space-y-3.5 max-h-[500px] overflow-y-auto pr-2">
            {steps.map((step, index) => {
              const isActive = index === activeStep;
              return (
                <button
                  key={index}
                  onClick={() => setActiveStep(index)}
                  className={`flex items-center text-left p-4 rounded-xl transition-all duration-300 border ${
                    isActive
                      ? "bg-white/[0.03] border-accent-violet text-white"
                      : "bg-transparent border-white/5 hover:border-white/10 text-neutral-400"
                  }`}
                >
                  <div className={`p-2.5 rounded-lg mr-4 border transition-colors duration-300 ${
                    isActive 
                      ? "bg-accent-violet/20 border-accent-violet text-white" 
                      : "bg-white/[0.02] border-white/5 text-neutral-500"
                  }`}>
                    {step.icon}
                  </div>
                  <div>
                    <span className="text-[10px] font-mono block text-neutral-500 font-bold mb-0.5">
                      STEP {step.number}
                    </span>
                    <span className="text-sm font-semibold block transition-colors duration-200">
                      {step.title}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Details Card Display */}
          <div className="lg:col-span-7 flex">
            <div className="w-full rounded-2xl glass-panel p-8 flex flex-col justify-between relative overflow-hidden bg-white/[0.005]">
              {/* Dynamic Glow Behind Detail Panel */}
              <div className="absolute top-0 right-0 w-[150px] h-[150px] rounded-full bg-accent-violet/10 blur-[50px] pointer-events-none" />
              
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStep}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6 h-full flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-6">
                      <div>
                        <span className="text-[10px] font-mono text-accent-violet font-bold uppercase tracking-widest block mb-1">
                          Pipeline Stage
                        </span>
                        <h4 className="text-xl font-bold text-white">
                          {steps[activeStep].title}
                        </h4>
                      </div>
                      <span className="text-3xl font-extrabold text-white/5 font-mono select-none">
                        #{steps[activeStep].number}
                      </span>
                    </div>

                    <p className="text-sm text-neutral-300 leading-relaxed font-light mb-6">
                      {steps[activeStep].shortDesc}
                    </p>

                    <div className="space-y-5">
                      <div className="p-4 rounded-xl bg-red-500/[0.02] border border-red-500/10">
                        <h5 className="text-xs font-semibold text-red-400 uppercase tracking-wider mb-1.5">
                          Technical Challenge
                        </h5>
                        <p className="text-xs sm:text-sm text-neutral-400 font-light leading-relaxed">
                          {steps[activeStep].challenge}
                        </p>
                      </div>

                      <div className="p-4 rounded-xl bg-emerald-500/[0.02] border border-emerald-500/10">
                        <h5 className="text-xs font-semibold text-emerald-400 uppercase tracking-wider mb-1.5">
                          Unified Engineering Solution
                        </h5>
                        <p className="text-xs sm:text-sm text-neutral-300 font-light leading-relaxed">
                          {steps[activeStep].solution}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-white/5 pt-6 mt-6">
                    <span className="text-[10px] font-mono text-neutral-500 font-bold uppercase tracking-widest block mb-2.5">
                      Technologies Involved
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {steps[activeStep].technologies.map((tech, idx) => (
                        <span
                          key={idx}
                          className="px-2.5 py-1 rounded-md bg-white/[0.03] border border-white/5 text-xs text-neutral-400 font-mono"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
