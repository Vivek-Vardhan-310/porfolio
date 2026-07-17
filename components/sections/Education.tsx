"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { education } from "@/constants/data";
import { GraduationCap, Calendar, Trophy } from "lucide-react";

export function Education() {
  return (
    <section id="education" className="section-padding relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
        <SectionHeading title="Education" subtitle="Academic Background" />

        <div className="max-w-3xl mx-auto space-y-6">
          {education.map((edu, index) => (
            <RevealOnScroll key={edu.degree} delay={index * 0.15}>
              <div className="group relative bg-card rounded-2xl border border-border-subtle p-6 sm:p-8 hover:border-accent/20 transition-all duration-300 hover:-translate-y-1">
                {/* Accent line */}
                <div className="absolute top-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                <div className="flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-6">
                  {/* Icon */}
                  <div className="w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center shrink-0 group-hover:bg-accent/20 transition-colors">
                    <GraduationCap className="w-7 h-7 text-accent" />
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
                      <h3 className="text-xl font-bold group-hover:text-accent transition-colors">
                        {edu.degree}
                      </h3>
                      <div className="flex items-center gap-1.5 text-sm text-muted">
                        <Calendar className="w-4 h-4" />
                        <span>{edu.year}</span>
                      </div>
                    </div>

                    <p className="text-accent/80 font-medium mb-1">{edu.field}</p>
                    <p className="text-muted text-sm mb-3">{edu.institution}</p>

                    {edu.description && (
                      <p className="text-sm text-muted leading-relaxed mb-3">
                        {edu.description}
                      </p>
                    )}

                    <div className="flex items-center gap-2">
                      <Trophy className="w-4 h-4 text-secondary" />
                      <span className="text-sm font-medium text-white">
                        {edu.scoreLabel}: {edu.score}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
