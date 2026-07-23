import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";

type ExternalLinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
  showIcon?: boolean;
};

export function ExternalLink({
  href,
  children,
  className = "",
  showIcon = true,
}: ExternalLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      <span>{children}</span>
      {showIcon ? (
        <ArrowUpRight
          className="inline-block size-3.5 shrink-0 opacity-70"
          aria-hidden
        />
      ) : null}
    </a>
  );
}
