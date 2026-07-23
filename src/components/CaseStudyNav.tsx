"use client";

import { CASE_STUDY_SECTIONS } from "@/content/artpraxis";

export function CaseStudyNav() {
  return (
    <nav
      aria-label="Case study sections"
      className="sticky top-[4.25rem] z-30 -mx-5 mb-10 border-y border-border bg-paper-elevated/95 backdrop-blur-md sm:-mx-8"
    >
      <div className="overflow-x-auto px-5 py-3 sm:px-8">
        <ul className="flex min-w-max gap-1">
          {CASE_STUDY_SECTIONS.map((section) => (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                className="inline-block rounded-md px-3 py-2 text-sm text-ink-soft transition-colors hover:bg-accent-wash hover:text-accent"
              >
                {section.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
