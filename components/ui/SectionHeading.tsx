"use client";

import { RevealOnScroll } from "./RevealOnScroll";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  subtitle: string;
  className?: string;
}

export function SectionHeading({ title, subtitle, className }: SectionHeadingProps) {
  return (
    <RevealOnScroll className={cn("text-center mb-16 md:mb-20", className)}>
      <p className="text-accent font-mono text-sm tracking-widest uppercase mb-3">
        {subtitle}
      </p>
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
        {title}
      </h2>
      <div className="mt-4 mx-auto w-20 h-1 rounded-full bg-gradient-to-r from-accent to-secondary" />
    </RevealOnScroll>
  );
}
