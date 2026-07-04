import { socialLinks } from "../data/portfolioData";
import { GithubIcon, LinkedinIcon, TwitterIcon } from "./ui/BrandIcons";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="border-t border-white/5 py-8 bg-[#07070a] text-neutral-500 text-xs">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <p>© {currentYear} Shubham Sharma. All rights reserved.</p>
        </div>
        
        <div className="flex space-x-6">
          <a
            href={socialLinks.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors duration-200"
            aria-label="LinkedIn"
          >
            <LinkedinIcon className="h-4.5 w-4.5" />
          </a>
          <a
            href={socialLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors duration-200"
            aria-label="GitHub"
          >
            <GithubIcon className="h-4.5 w-4.5" />
          </a>
          <a
            href={socialLinks.twitter}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors duration-200"
            aria-label="Twitter"
          >
            <TwitterIcon className="h-4.5 w-4.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
