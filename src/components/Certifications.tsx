import React from "react";
import { certificationsData } from "../data/portfolioData";
import { Award, ShieldAlert } from "lucide-react";
import { motion } from "framer-motion";

export default function Certifications() {
  return (
    <section id="certifications" className="py-20 relative bg-transparent border-t border-white/5">
      {/* Background element */}
      <div className="absolute top-[30%] right-[10%] w-[200px] h-[200px] rounded-full bg-accent-violet/5 blur-[80px] pointer-events-none" />

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-left mb-12">
          <h2 className="text-xs font-bold tracking-widest text-accent-violet uppercase mb-2">07 / Verification</h2>
          <h3 className="text-3xl font-extrabold text-white">Certifications</h3>
          <div className="h-[1px] w-20 bg-accent-violet mt-4" />
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {certificationsData.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="p-5 rounded-2xl glass-panel bg-white/[0.005] hover:bg-white/[0.015] border-white/5 transition-all duration-300 flex flex-col justify-between items-start group hover:border-accent-violet/20"
            >
              <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/5 group-hover:bg-accent-violet/10 group-hover:border-accent-violet/20 transition-all duration-300 mb-4">
                <Award className="h-5 w-5 text-accent-violet" />
              </div>
              
              <div>
                <h4 className="text-sm font-bold text-white mb-1 group-hover:text-accent-indigo transition-colors duration-200">
                  {cert.title}
                </h4>
                <p className="text-xs text-neutral-400 font-mono">
                  Issued by {cert.issuer}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
