import { Linkedin, ChevronRight } from "lucide-react";

export function LinkedInCard() {
  return (
    <div className="flex items-center gap-4 rounded-2xl bg-primary-soft p-5">
      <div className="flex-1">
        <div className="mb-1 flex items-center gap-1.5 text-secondary">
          <Linkedin size={20} className="text-[#0A66C2]" fill="#0A66C2" stroke="white" />
          <span className="text-sm font-semibold">LinkedIn</span>
        </div>
        <p className="text-lg font-semibold leading-tight text-secondary">
          Stay up to date!
        </p>
      </div>
      <a
        href="https://www.linkedin.com"
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center gap-2 rounded-xl bg-secondary px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-secondary-light"
      >
        Follow us on LinkedIn
        <ChevronRight size={16} />
      </a>
    </div>
  );
}
