import React from "react";
import { experienceData } from "../data/portfolioData";
import { Briefcase, Calendar, MapPin } from "lucide-react";
import { motion } from "framer-motion";

export default function Experience() {
  return (
    <section id="experience" className="py-24 relative bg-transparent">
      {/* Background decoration */}
      <div className="absolute top-[30%] left-[2%] w-[250px] h-[250px] rounded-full bg-accent-indigo/5 blur-[100px] pointer-events-none" />

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-left mb-16">
          <h2 className="text-xs font-bold tracking-widest text-accent-indigo uppercase mb-2">04 / Journey</h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-white">Professional Experience</h3>
          <div className="h-[1px] w-20 bg-accent-indigo mt-4" />
        </div>

        {/* Timeline Layout */}
        <div className="relative border-l border-white/5 pl-6 sm:pl-8 ml-4 space-y-12">
          {experienceData.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="relative group"
            >
              {/* Pulsing timelines dot node */}
              <div className="absolute -left-[35px] sm:-left-[43px] top-1.5 h-6 w-6 rounded-full bg-background border border-white/10 flex items-center justify-center group-hover:border-accent-indigo transition-colors duration-300">
                <div className="h-2.5 w-2.5 rounded-full bg-accent-indigo animate-pulse" />
              </div>

              {/* Card content container */}
              <div className="p-6 sm:p-8 rounded-2xl glass-panel bg-white/[0.005] group-hover:bg-white/[0.015] border-white/5 transition-all duration-300">
                
                {/* Meta details row */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/5 pb-4 mb-6">
                  <div>
                    <h4 className="text-lg font-bold text-white group-hover:text-accent-indigo transition-colors duration-300">
                      {exp.role}
                    </h4>
                    <div className="flex items-center space-x-2 text-sm text-neutral-400 mt-1">
                      <span className="font-semibold text-white">{exp.company}</span>
                      <span>•</span>
                      <div className="flex items-center">
                        <MapPin className="h-3.5 w-3.5 mr-1" />
                        <span>{exp.location}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center text-xs font-mono text-neutral-400 bg-white/[0.03] border border-white/5 px-3 py-1 rounded-full w-fit">
                    <Calendar className="h-3.5 w-3.5 mr-2 text-accent-indigo" />
                    <span>{exp.period}</span>
                  </div>
                </div>

                {/* Achievements List */}
                <ul className="space-y-3.5 mb-6">
                  {exp.highlights.map((highlight, idx) => (
                    <li key={idx} className="flex items-start text-xs sm:text-sm text-neutral-300 font-light leading-relaxed">
                      <span className="h-1.5 w-1.5 rounded-full bg-accent-indigo mt-2 mr-3 shrink-0" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                {/* Technologies tag group */}
                <div className="flex flex-wrap gap-2 pt-2 border-t border-white/5">
                  {exp.techStack.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-md bg-white/[0.02] border border-white/5 text-xs text-neutral-400 font-mono"
                    >
                      {tech}
                    </span>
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
