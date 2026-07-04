import React, { useState } from "react";
import { skillCategories } from "../data/portfolioData";
import { motion } from "framer-motion";

export default function TechStack() {
  const [activeCategory, setActiveCategory] = useState<number>(-1); // -1 for All

  const filteredCategories = activeCategory === -1 
    ? skillCategories 
    : [skillCategories[activeCategory]];

  return (
    <section id="skills" className="py-24 relative bg-transparent">
      {/* Background visual detail */}
      <div className="absolute top-[20%] right-[2%] w-[250px] h-[250px] rounded-full bg-accent-teal/5 blur-[100px] pointer-events-none" />

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-left mb-16">
          <h2 className="text-xs font-bold tracking-widest text-accent-teal uppercase mb-2">05 / Toolbox</h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-white">Technical Stack</h3>
          <div className="h-[1px] w-20 bg-accent-teal mt-4" />
        </div>

        {/* Categories Tab Selector */}
        <div className="flex flex-wrap gap-2.5 mb-12 pb-4 border-b border-white/5">
          <button
            onClick={() => setActiveCategory(-1)}
            className={`px-4 py-2 rounded-full text-xs font-semibold border transition-all duration-300 ${
              activeCategory === -1
                ? "bg-white text-black border-white"
                : "bg-transparent border-white/5 text-neutral-400 hover:border-white/10 hover:text-white"
            }`}
          >
            All Tech
          </button>
          {skillCategories.map((cat, index) => (
            <button
              key={index}
              onClick={() => setActiveCategory(index)}
              className={`px-4 py-2 rounded-full text-xs font-semibold border transition-all duration-300 ${
                activeCategory === index
                  ? "bg-white text-black border-white"
                  : "bg-transparent border-white/5 text-neutral-400 hover:border-white/10 hover:text-white"
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>

        {/* Skill Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="p-6 rounded-2xl glass-panel bg-white/[0.005] border-white/5 flex flex-col justify-between"
            >
              <div>
                <h4 className="text-sm font-bold text-neutral-400 uppercase tracking-widest border-b border-white/5 pb-3 mb-4">
                  {category.title}
                </h4>
                
                <div className="space-y-4">
                  {category.skills.map((skill) => (
                    <div key={skill.name} className="flex justify-between items-center group">
                      <span className="text-sm font-semibold text-white group-hover:text-accent-teal transition-colors duration-200">
                        {skill.name}
                      </span>
                      <span className="text-[10px] font-mono text-neutral-500 bg-white/[0.03] border border-white/5 px-2 py-0.5 rounded uppercase">
                        {skill.level}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
