"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { certificates } from "@/constants/data";
import { Award, ExternalLink } from "lucide-react";

export function Certificates() {
  return (
    <section id="certificates" className="section-padding relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
        <SectionHeading title="Certifications" subtitle="Credentials" />

        <div className="relative max-w-3xl mx-auto">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-1/2 md:-translate-x-px top-0 bottom-0 w-px bg-gradient-to-b from-accent/50 via-secondary/50 to-accent/50" />

          <div className="space-y-12">
            {certificates.map((cert, index) => {
              const isLeft = index % 2 === 0;

              return (
                <RevealOnScroll
                  key={cert.title}
                  delay={index * 0.1}
                  direction={isLeft ? "left" : "right"}
                >
                  <div
                    className={`relative flex items-center gap-6 md:gap-0 ${
                      isLeft ? "md:flex-row" : "md:flex-row-reverse"
                    }`}
                  >
                    {/* Timeline dot */}
                    <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-accent border-2 border-background z-10 shadow-[0_0_10px_rgba(79,70,229,0.5)]" />

                    {/* Card */}
                    <div className={`ml-12 md:ml-0 md:w-[calc(50%-2rem)] ${isLeft ? "md:pr-0" : "md:pl-0"}`}>
                      <div className="group bg-card rounded-xl border border-border-subtle p-5 hover:border-accent/20 transition-all duration-300 hover:-translate-y-1">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center shrink-0 group-hover:bg-accent/20 transition-colors">
                            <Award className="w-6 h-6 text-accent" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h3 className="font-semibold text-white mb-1 group-hover:text-accent transition-colors">
                              {cert.title}
                            </h3>
                            <p className="text-sm text-muted mb-2">{cert.issuer}</p>
                            <div className="flex items-center justify-between">
                              <span className="inline-flex items-center gap-1 text-xs text-secondary font-medium">
                                <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
                                {cert.status}
                              </span>
                              <button
                                className="inline-flex items-center gap-1.5 text-xs text-muted hover:text-accent transition-colors cursor-pointer"
                                aria-label={`View ${cert.title} certificate`}
                              >
                                <ExternalLink className="w-3 h-3" />
                                View
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </RevealOnScroll>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
