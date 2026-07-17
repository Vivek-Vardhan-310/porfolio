"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { TiltCard } from "@/components/ui/TiltCard";
import { projects } from "@/constants/data";
import { ExternalLink, Code2, FileText, CheckCircle2 } from "lucide-react";
import Image from "next/image";

export function Projects() {
  return (
    <section id="projects" className="section-padding relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
        <SectionHeading title="Featured Projects" subtitle="What I've Built" />

        <div className="grid lg:grid-cols-2 gap-8 items-stretch">
          {projects.map((project, index) => (
            <RevealOnScroll
              key={project.id}
              delay={index * 0.15}
              direction={index % 2 === 0 ? "left" : "right"}
              className="h-full"
            >
              <TiltCard tiltStrength={5} className="h-full">
                <div className="group animated-border rounded-2xl h-full">
                  <div className="relative bg-card rounded-2xl overflow-hidden h-full flex flex-col justify-between">
                    {/* Project Image and Info */}
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        {/* Project Image */}
                        <div className="relative h-48 sm:h-56 overflow-hidden">
                          <Image
                            src={project.image}
                            alt={project.title}
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                            sizes="(max-width: 1024px) 100vw, 50vw"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />

                          {/* Action Buttons Overlay */}
                          <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            {project.github && (
                              <a
                                href={project.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-9 h-9 rounded-lg glass flex items-center justify-center text-white hover:bg-accent/20 transition-colors"
                                aria-label={`${project.title} GitHub`}
                              >
                                <Code2 className="w-4 h-4" />
                              </a>
                            )}
                            {project.liveDemo && (
                              <a
                                href={project.liveDemo}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-9 h-9 rounded-lg glass flex items-center justify-center text-white hover:bg-accent/20 transition-colors"
                                aria-label={`${project.title} Live Demo`}
                              >
                                <ExternalLink className="w-4 h-4" />
                              </a>
                            )}
                          </div>
                        </div>

                        {/* Project Content */}
                        <div className="p-6 pb-0">
                          <h3 className="text-xl font-bold mb-3 group-hover:text-accent transition-colors">
                            {project.title}
                          </h3>

                          <p className="text-sm text-muted leading-relaxed mb-4 line-clamp-3">
                            {project.description}
                          </p>

                          {/* Features */}
                          <div className="mb-4 space-y-2">
                            {project.features.slice(0, 3).map((feature) => (
                              <div
                                key={feature}
                                className="flex items-start gap-2 text-sm text-gray-400"
                              >
                                <CheckCircle2 className="w-4 h-4 text-secondary mt-0.5 shrink-0" />
                                <span>{feature}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Tech Stack */}
                      <div className="px-6 mb-5">
                        <div className="flex flex-wrap gap-2">
                          {project.tech.map((tech) => (
                            <span key={tech} className="tech-badge">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Action Links */}
                    <div className="p-6 pt-0">
                      <div className="flex items-center gap-3 pt-4 border-t border-border-subtle">
                        {project.github && (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 text-sm text-muted hover:text-white transition-colors"
                          >
                            <Code2 className="w-4 h-4" />
                            Source Code
                          </a>
                        )}
                        {project.liveDemo && (
                          <a
                            href={project.liveDemo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 text-sm text-accent hover:text-accent-light transition-colors"
                          >
                            <ExternalLink className="w-4 h-4" />
                            Live Demo
                          </a>
                        )}
                        {project.caseStudy && (
                          <a
                            href={project.caseStudy}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 text-sm text-muted hover:text-white transition-colors"
                          >
                            <FileText className="w-4 h-4" />
                            Case Study
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </TiltCard>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
