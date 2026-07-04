import { Mail, Send } from "lucide-react";
import { socialLinks } from "../data/portfolioData";
import { GithubIcon, LinkedinIcon } from "./ui/BrandIcons";

export default function Contact() {
  return (
    <section id="contact" className="py-24 relative bg-transparent">
      {/* Background details */}
      <div className="absolute top-[20%] left-[5%] w-[350px] h-[350px] rounded-full bg-accent-indigo/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[10%] right-[5%] w-[300px] h-[300px] rounded-full bg-accent-teal/5 blur-[100px] pointer-events-none" />

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-left mb-16">
          <h2 className="text-xs font-bold tracking-widest text-accent-indigo uppercase mb-2">08 / Connection</h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-white">Get In Touch</h3>
          <div className="h-[1px] w-20 bg-accent-indigo mt-4" />
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Quick Links Column */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <h4 className="text-lg font-bold text-white mb-2">Let's discuss a project</h4>
              <p className="text-sm text-neutral-400 font-light leading-relaxed">
                Whether you're looking to build custom Agentic AI workflows, optimize enterprise APIs, or scale microservice systems, I am open to collaborating.
              </p>
            </div>

            {/* Social Cards */}
            <div className="space-y-4">
              <a
                href={`mailto:${socialLinks.email}`}
                className="flex items-center p-4 rounded-xl glass-panel bg-white/[0.005] hover:bg-white/[0.015] border-white/5 hover:border-accent-indigo/20 transition-all duration-300 group"
              >
                <div className="p-2.5 rounded-lg bg-white/[0.03] border border-white/5 text-neutral-400 group-hover:text-accent-indigo group-hover:bg-accent-indigo/10 transition-all duration-300 mr-4">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-neutral-500 font-bold block mb-0.5">EMAIL</span>
                  <span className="text-sm font-semibold text-neutral-300 group-hover:text-white transition-colors duration-200">
                    {socialLinks.email}
                  </span>
                </div>
              </a>

              <a
                href={socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center p-4 rounded-xl glass-panel bg-white/[0.005] hover:bg-white/[0.015] border-white/5 hover:border-accent-indigo/20 transition-all duration-300 group"
              >
                <div className="p-2.5 rounded-lg bg-white/[0.03] border border-white/5 text-neutral-400 group-hover:text-accent-indigo group-hover:bg-accent-indigo/10 transition-all duration-300 mr-4">
                  <LinkedinIcon className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-neutral-500 font-bold block mb-0.5">LINKEDIN</span>
                  <span className="text-sm font-semibold text-neutral-300 group-hover:text-white transition-colors duration-200">
                    its-shubham
                  </span>
                </div>
              </a>

              <a
                href={socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center p-4 rounded-xl glass-panel bg-white/[0.005] hover:bg-white/[0.015] border-white/5 hover:border-accent-indigo/20 transition-all duration-300 group"
              >
                <div className="p-2.5 rounded-lg bg-white/[0.03] border border-white/5 text-neutral-400 group-hover:text-accent-indigo group-hover:bg-accent-indigo/10 transition-all duration-300 mr-4">
                  <GithubIcon className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-neutral-500 font-bold block mb-0.5">GITHUB</span>
                  <span className="text-sm font-semibold text-neutral-300 group-hover:text-white transition-colors duration-200">
                    its-Shubham
                  </span>
                </div>
              </a>
            </div>
          </div>

          {/* Formspree Email Form Column */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl glass-panel p-8 bg-white/[0.005] border-white/5 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-[150px] h-[150px] rounded-full bg-accent-indigo/5 blur-[50px] pointer-events-none" />
              
              <form 
                method="POST" 
                action="https://formspree.io/f/xeqnwded" 
                className="space-y-6"
              >
                <div className="space-y-1.5">
                  <label htmlFor="email" className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                    Your Email Address
                  </label>
                  <input
                    id="email"
                    type="email"
                    name="_replyto"
                    required
                    placeholder="name@company.com"
                    className="w-full bg-white/[0.02] border border-white/5 focus:border-accent-indigo focus:ring-1 focus:ring-accent-indigo rounded-xl px-4 py-3.5 text-sm text-white placeholder-neutral-500 transition-all duration-300 focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="message" className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                    Your Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    placeholder="Let's build something great together..."
                    className="w-full bg-white/[0.02] border border-white/5 focus:border-accent-indigo focus:ring-1 focus:ring-accent-indigo rounded-xl px-4 py-3.5 text-sm text-white placeholder-neutral-500 transition-all duration-300 focus:outline-none resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center px-6 py-4 rounded-xl text-sm font-semibold bg-white text-black hover:bg-neutral-200 transition-all duration-300 group shadow-md"
                >
                  Send Message
                  <Send className="ml-2 h-4 w-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
