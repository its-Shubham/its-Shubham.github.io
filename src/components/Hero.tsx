import React, { useState, useEffect } from "react";
import { ArrowDown, Brain, Database, ArrowRight } from "lucide-react";
import { getExperienceString } from "../utils/date";
import { mainIntro, socialLinks } from "../data/portfolioData";
import { motion } from "framer-motion";

export default function Hero() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [experienceText, setExperienceText] = useState("");

  useEffect(() => {
    // Dynamic calculate experience
    setExperienceText(getExperienceString("2022-10-01"));
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <section
      id="hero"
      onMouseMove={handleMouseMove}
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-transparent"
    >
      {/* Vercel-style background grid */}
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
      
      {/* Dynamic Cursor Spotlight Radial Glow */}
      <div
        className="absolute w-[600px] h-[600px] rounded-full pointer-events-none opacity-20 filter blur-[100px] transition-all duration-300 ease-out hidden md:block"
        style={{
          background: "radial-gradient(circle, rgba(99, 102, 241, 0.25) 0%, rgba(20, 184, 166, 0.05) 50%, transparent 100%)",
          left: `${mousePos.x - 300}px`,
          top: `${mousePos.y - 300}px`,
        }}
      />

      {/* Static Glows for backup/mobile */}
      <div className="absolute top-[20%] left-[10%] w-[300px] h-[300px] rounded-full bg-accent-indigo/10 blur-[80px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[10%] w-[350px] h-[350px] rounded-full bg-accent-teal/5 blur-[100px] pointer-events-none" />

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        {/* Dynamic Experience Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full glass-panel border-white/10 mb-8 text-xs sm:text-sm text-neutral-300 font-medium"
        >
          <span className="flex h-2 w-2 rounded-full bg-accent-teal animate-pulse" />
          <span>{experienceText} of Unified & AI Experience</span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white mb-6 leading-[1.1]"
        >
          Engineering the Future of
          <span className="block mt-2 bg-clip-text text-transparent bg-gradient-to-r from-white via-neutral-200 to-white/40">
            Unified Systems & AI
          </span>
        </motion.h1>

        {/* Description / Subheading */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-base sm:text-xl text-neutral-400 max-w-2xl mb-10 leading-relaxed font-light"
        >
          Senior Software Engineer at <span className="text-white font-medium">{mainIntro.company}</span>. 
          Designing autonomous multi-agent systems, text-to-SQL RAG pipelines, and microservice architectures 
          while coordinating frontend development, CI/CD pipelines, and DevOps.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6 w-full sm:w-auto mb-16 justify-center"
        >
          <a
            href="#projects"
            className="flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-semibold bg-white text-black hover:bg-neutral-200 shadow-lg shadow-white/5 transition-all duration-300 group"
          >
            View Featured Projects
            <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform duration-200" />
          </a>
          <a
            href="#contact"
            className="flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-semibold glass-panel text-white hover:bg-white/5 transition-all duration-300"
          >
            Get In Touch
          </a>
        </motion.div>

        {/* Micro-Features grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-4xl text-left border-t border-white/5 pt-12"
        >
          <div className="flex space-x-3 p-4">
            <Brain className="h-6 w-6 text-accent-indigo shrink-0" />
            <div>
              <h3 className="text-sm font-semibold text-white">Agentic Orchestration</h3>
              <p className="text-xs text-neutral-400 mt-1">Multi-agent workflows, prompt chains, routing, and guardrails.</p>
            </div>
          </div>
          <div className="flex space-x-3 p-4">
            <Database className="h-6 w-6 text-accent-teal shrink-0" />
            <div>
              <h3 className="text-sm font-semibold text-white">Production-Ready RAG</h3>
              <p className="text-xs text-neutral-400 mt-1">Text-to-SQL report generators, semantic caching, vector retrieval.</p>
            </div>
          </div>
          <div className="flex space-x-3 p-4 sm:col-span-2 lg:col-span-1">
            <svg
              className="h-6 w-6 text-accent-violet shrink-0"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
              />
            </svg>
            <div>
              <h3 className="text-sm font-semibold text-white">Unified System Delivery</h3>
              <p className="text-xs text-neutral-400 mt-1">End-to-end frontend/backend, microservices, and Docker/CI/CD pipelines.</p>
            </div>
          </div>
        </motion.div>

        {/* Down Arrow */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 animate-bounce opacity-40">
          <a href="#about" aria-label="Scroll down">
            <ArrowDown className="h-5 w-5 text-white" />
          </a>
        </div>
      </div>
    </section>
  );
}
