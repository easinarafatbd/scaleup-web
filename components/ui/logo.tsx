"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

/** Goes home. On the homepage itself it scrolls back to the very top. */
export function Logo({ className }: { className?: string }) {
  const pathname = usePathname();
  return (
    <Link
      href="/"
      onClick={(e) => {
        if (pathname === "/") {
          e.preventDefault();
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      }}
      aria-label="ScaleUp Web — home"
      className={cn(
        "group inline-flex items-center gap-2 font-display text-[19px] font-semibold text-fg",
        className
      )}
    >
      <span className="relative flex h-6 w-6 items-center justify-center">
        <span className="absolute inset-0 rounded-[7px] bg-accent transition-transform duration-500 ease-out-expo group-hover:rotate-90" />
        <span className="relative h-2 w-2 rounded-full bg-accent-ink" />
      </span>
      <span>
        ScaleUp<span className="serif-accent text-[1.12em] text-muted">web</span>
      </span>
    </Link>
  );
}
