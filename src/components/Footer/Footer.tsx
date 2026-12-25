import { ArrowUp } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../UI/BrandIcons';
import { personalData } from '../../data/personal';

interface FooterProps {
  onScrollTop: () => void;
}

const CURRENT_YEAR = new Date().getFullYear();

export function Footer({ onScrollTop }: FooterProps) {

  return (
    <footer className="border-t border-white/[0.06] bg-[#09090B] py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8">
        <div>
          <p className="font-display text-base font-semibold text-[#F4F4F6]">
            {personalData.name}
          </p>
          <p className="mt-1 font-mono text-xs text-[#686E7D]">
            {personalData.shortLocation} · &copy; {CURRENT_YEAR} All rights reserved.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={personalData.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-[#A1A1AA] transition-colors hover:border-indigo-400/50 hover:text-indigo-300"
          >
            <GithubIcon className="h-4 w-4" />
          </a>
          <a
            href={personalData.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-[#A1A1AA] transition-colors hover:border-indigo-400/50 hover:text-indigo-300"
          >
            <LinkedinIcon className="h-4 w-4" />
          </a>
          <button
            type="button"
            onClick={onScrollTop}
            data-cursor-text="TOP"
            className="ml-2 inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-2 font-mono text-xs text-[#A1A1AA] transition-colors hover:border-indigo-400/40 hover:text-indigo-300"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
