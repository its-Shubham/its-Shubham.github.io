import React, { useRef, useState, useEffect } from "react";
import { projectsData } from "../data/portfolioData";
import { Cpu, Code2, Shield, ChevronLeft, ChevronRight } from "lucide-react";
import { GithubIcon } from "./ui/BrandIcons";
import { motion } from "framer-motion";

export default function Projects() {
  const icons = [
    <Code2 className="h-5 w-5 text-accent-indigo" />,
    <Cpu className="h-5 w-5 text-accent-teal" />,
    <Shield className="h-5 w-5 text-accent-violet" />
  ];

  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateScrollState = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setCanScrollLeft(scrollLeft > 5);
      setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 5);
      
      // Calculate current active index
      const cardWidth = scrollRef.current.firstElementChild?.clientWidth || clientWidth;
      const index = Math.round(scrollLeft / (cardWidth + 32)); // 32 is the gap-8 spacing
      setActiveIndex(index);
    }
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (el) {
      el.addEventListener("scroll", updateScrollState);
      // Run once on load
      updateScrollState();
    }
    return () => {
      if (el) el.removeEventListener("scroll", updateScrollState);
    };
  }, []);

  const handleScroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const { clientWidth } = scrollRef.current;
      const scrollAmount = clientWidth * 0.75;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth"
      });
    }
  };

  const scrollToCard = (index: number) => {
    if (scrollRef.current) {
      const cardWidth = scrollRef.current.firstElementChild?.clientWidth || 0;
      scrollRef.current.scrollTo({
        left: index * (cardWidth + 32),
        behavior: "smooth"
      });
    }
  };

  return (
    <section id="projects" className="py-24 relative bg-transparent border-t border-white/5 overflow-hidden">
      {/* Background visual glows */}
      <div className="absolute top-[25%] left-[5%] w-[300px] h-[300px] rounded-full bg-accent-indigo/5 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[5%] w-[250px] h-[250px] rounded-full bg-accent-teal/5 blur-[90px] pointer-events-none" />

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with Navigation Arrows */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-16">
          <div className="text-left">
            <h2 className="text-xs font-bold tracking-widest text-accent-indigo uppercase mb-2">06 / Portfolio</h2>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-white">Featured Projects</h3>
            <p className="text-sm text-neutral-400 mt-2 font-light">
              Selected product case studies built to solve real-world problems.
            </p>
            <div className="h-[1px] w-20 bg-accent-indigo mt-4" />
          </div>
          
          {/* Navigation Controls */}
          <div className="flex items-center space-x-3 self-end sm:self-auto">
            <button
              onClick={() => handleScroll("left")}
              disabled={!canScrollLeft}
              className={`p-2.5 rounded-full border transition-all duration-300 ${
                canScrollLeft
                  ? "bg-white/[0.03] border-white/10 text-white hover:bg-white/10 hover:border-white/20 cursor-pointer"
                  : "border-white/5 text-neutral-600 cursor-not-allowed"
              }`}
              aria-label="Previous Project"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={() => handleScroll("right")}
              disabled={!canScrollRight}
              className={`p-2.5 rounded-full border transition-all duration-300 ${
                canScrollRight
                  ? "bg-white/[0.03] border-white/10 text-white hover:bg-white/10 hover:border-white/20 cursor-pointer"
                  : "border-white/5 text-neutral-600 cursor-not-allowed"
              }`}
              aria-label="Next Project"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Carousel Container */}
        <div
          ref={scrollRef}
          className="flex gap-8 overflow-x-auto snap-x snap-mandatory scrollbar-none pb-8 cursor-grab active:cursor-grabbing"
          style={{ scrollSnapStop: "always" }}
        >
          {projectsData.map((project, index) => (
            <div
              key={project.id}
              className="snap-center shrink-0 w-full sm:w-[90%] md:w-[75%] lg:w-[65%] flex"
            >
              <div className="w-full rounded-2xl glass-panel p-8 bg-white/[0.005] hover:bg-white/[0.015] border-white/5 hover:border-accent-indigo/30 transition-all duration-300 flex flex-col justify-between group">
                
                <div>
                  {/* Header Row */}
                  <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-6">
                    <div className="flex items-center space-x-3.5">
                      <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/5 group-hover:bg-accent-indigo/10 group-hover:border-accent-indigo/20 transition-all duration-300">
                        {icons[index % icons.length]}
                      </div>
                      <div>
                        <h4 className="text-lg font-bold text-white group-hover:text-accent-indigo transition-colors duration-300">
                          {project.title}
                        </h4>
                        <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest">
                          Case Study
                        </span>
                      </div>
                    </div>
                    
                    <a
                      href={project.githubUrl || `https://github.com/its-Shubham/${project.id}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-neutral-500 hover:text-white transition-colors duration-200"
                      aria-label="GitHub Repository"
                    >
                      <GithubIcon className="h-5 w-5" />
                    </a>
                  </div>

                  {/* Pitch Line */}
                  <p className="text-sm font-semibold text-neutral-300 mb-4 font-sans italic">
                    "{project.tagline}"
                  </p>

                  {/* Descriptions */}
                  <p className="text-xs sm:text-sm text-neutral-400 font-light leading-relaxed mb-6">
                    {project.overview}
                  </p>

                  <div className="space-y-4 mb-6">
                    <div className="text-left">
                      <h5 className="text-[10px] font-mono text-accent-indigo font-bold uppercase tracking-wider mb-1">
                        Architecture
                      </h5>
                      <p className="text-xs text-neutral-300 font-light leading-relaxed">
                        {project.architecture}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                      <div className="p-3.5 rounded-xl bg-red-500/[0.01] border border-red-500/5">
                        <h6 className="text-[10px] font-semibold text-red-400 uppercase tracking-wider mb-1">
                          Core Challenge
                        </h6>
                        <p className="text-xs text-neutral-400 font-light leading-relaxed">
                          {project.challenges}
                        </p>
                      </div>

                      <div className="p-3.5 rounded-xl bg-emerald-500/[0.01] border border-emerald-500/5">
                        <h6 className="text-[10px] font-semibold text-emerald-400 uppercase tracking-wider mb-1">
                          Engineering Result
                        </h6>
                        <p className="text-xs text-neutral-300 font-light leading-relaxed">
                          {project.impact}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Tech stack badge container */}
                <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5">
                  {project.technologies.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 rounded bg-white/[0.02] border border-white/5 text-[10px] text-neutral-400 font-mono"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

              </div>
            </div>
          ))}
        </div>

        {/* Indicator Dots */}
        <div className="flex justify-center space-x-2.5 mt-6">
          {projectsData.map((_, index) => (
            <button
              key={index}
              onClick={() => scrollToCard(index)}
              className={`h-2 rounded-full transition-all duration-300 ${
                activeIndex === index
                  ? "w-8 bg-accent-indigo"
                  : "w-2 bg-white/10 hover:bg-white/20"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
