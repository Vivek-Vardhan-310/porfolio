"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { GlowCard } from "@/components/ui/GlowCard";
import { skillCategories } from "@/constants/data";
import {
  Code2,
  Layout,
  Server,
  Database,
  Brain,
  Wrench,
} from "lucide-react";

const iconMap: Record<string, React.ElementType> = {
  Code2,
  Layout,
  Server,
  Database,
  Brain,
  Wrench,
};

export function Skills() {
  return (
    <section id="skills" className="section-padding relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
        <SectionHeading title="Skills & Technologies" subtitle="What I Work With" />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {skillCategories.map((category, categoryIndex) => {
            const IconComponent = iconMap[category.icon] || Code2;

            return (
              <RevealOnScroll
                key={category.title}
                delay={categoryIndex * 0.1}
                className="h-full"
              >
                <GlowCard className="h-full group flex flex-col justify-between">
                  <div className="p-6">
                    {/* Category Header */}
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center text-accent group-hover:bg-accent/20 transition-colors">
                        <IconComponent className="w-5 h-5" />
                      </div>
                      <h3 className="text-lg font-semibold">{category.title}</h3>
                    </div>

                    {/* Skills */}
                    <div className="space-y-4">
                      {category.skills.map((skill) => (
                        <div key={skill.name} className="group/skill">
                          <div className="flex items-center justify-between mb-1.5">
                            <span className="text-sm font-medium text-gray-300 group-hover/skill:text-white transition-colors">
                              {skill.name}
                            </span>
                            <span className="text-xs text-muted font-mono">
                              {skill.level}%
                            </span>
                          </div>
                          <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-accent to-secondary transition-all duration-1000 ease-out"
                              style={{ width: `${skill.level}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </GlowCard>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}
