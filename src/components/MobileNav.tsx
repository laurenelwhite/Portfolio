"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_LINKS, SITE } from "@/lib/constants";

type MobileNavProps = {
  id: string;
  open: boolean;
  onClose: () => void;
};

function isActivePath(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function MobileNav({ id, open, onClose }: MobileNavProps) {
  const pathname = usePathname();

  if (!open) return null;

  return (
    <div
      id={id}
      className="border-t border-border bg-paper-elevated md:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
    >
      <nav className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-4 sm:px-8">
        {NAV_LINKS.map((link) => {
          const active = isActivePath(pathname, link.href);
          return (
            <Link
              key={link.href}
              href={link.href}
              onClick={onClose}
              className={`rounded-md px-3 py-3 text-base ${
                active
                  ? "bg-accent-wash font-medium text-accent"
                  : "text-ink-soft hover:bg-paper-deep/60 hover:text-ink"
              }`}
            >
              {link.label}
            </Link>
          );
        })}
        <a
          href={SITE.resume}
          onClick={onClose}
          className="mt-2 rounded-md border border-border-strong px-3 py-3 text-base font-medium text-ink"
        >
          Resume
        </a>
      </nav>
    </div>
  );
}
