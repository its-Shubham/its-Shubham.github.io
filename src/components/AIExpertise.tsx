import React from "react";
import { aiExpertise } from "../data/portfolioData";
import { BrainCircuit, Server, Cpu, Gauge } from "lucide-react";
import { motion } from "framer-motion";

export default function AIExpertise() {
  // Mapping icons to items
  const icons = [
    <BrainCircuit className="h-6 w-6 text-accent-indigo" />,
    <Server className="h-6 w-6 text-accent-teal" />,
    <Cpu className="h-6 w-6 text-accent-violet" />,
    <Gauge className="h-6 w-6 text-accent-indigo" />
  ];

  return (
    <section id="ai-expertise" className="py-24 relative bg-transparent">
      {/* Background radial glows */}
      <div className="absolute top-[20%] left-[5%] w-[300px] h-[300px] rounded-full bg-accent-indigo/5 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[5%] w-[300px] h-[300px] rounded-full bg-accent-teal/5 blur-[100px] pointer-events-none" />

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-left mb-16">
          <h2 className="text-xs font-bold tracking-widest text-accent-teal uppercase mb-2">02 / Competency</h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-white">AI Expertise</h3>
          <div className="h-[1px] w-20 bg-accent-teal mt-4" />
        </div>

        {/* Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {aiExpertise.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-8 rounded-2xl glass-panel glass-panel-hover flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5">
                    {icons[index % icons.length]}
                  </div>
                  <span className="text-[10px] tracking-widest text-neutral-500 font-mono font-bold">
                    [ MODULE_0{index + 1} ]
                  </span>
                </div>
                
                <h4 className="text-lg font-bold text-white mb-3">{item.title}</h4>
                <p className="text-xs sm:text-sm text-neutral-400 mb-6 font-light leading-relaxed">
                  {item.description}
                </p>
                
                <ul className="space-y-3.5 border-t border-white/5 pt-6">
                  {item.details.map((detail, idx) => (
                    <li key={idx} className="flex items-start text-xs sm:text-sm text-neutral-300 font-light leading-relaxed">
                      <span className="h-1.5 w-1.5 rounded-full bg-accent-teal mt-2 mr-3 shrink-0" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
