"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { GlowCard } from "@/components/ui/GlowCard";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { stats, areasOfInterest } from "@/constants/data";
import { MapPin, Sparkles } from "lucide-react";

export function About() {
  return (
    <section id="about" className="section-padding relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
        <SectionHeading title="About Me" subtitle="Who I Am" />

        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12 items-stretch">
          {/* Story Card */}
          <RevealOnScroll className="lg:col-span-3 h-full" delay={0.1}>
            <GlowCard className="h-full flex flex-col">
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-6">
                    <Sparkles className="w-5 h-5 text-accent" />
                    <h3 className="text-lg font-semibold">My Journey</h3>
                  </div>

                  <div className="space-y-4 text-muted leading-relaxed">
                    <p>
                      I&apos;m a Computer Science undergraduate at Geethanjali College of Engineering
                      and Technology, driven by a deep curiosity for how software can solve
                      real-world problems at scale.
                    </p>
                    <p>
                      My journey began with core programming in Java and C, and has since expanded
                      into Full-Stack Development with React, Node.js, and cloud-native platforms.
                      I&apos;ve built everything from intelligent ML-powered ticket classification systems
                      to scalable club management platforms deployed in production.
                    </p>
                    <p>
                      What excites me most is the intersection of Application Development and
                      Artificial Intelligence — building software that not only works beautifully
                      but thinks intelligently. I&apos;m actively exploring Generative AI, Cloud
                      Technologies, and Enterprise Software patterns.
                    </p>
                  </div>
                </div>

                <div>
                  <div className="flex items-center gap-2 mt-6 text-sm text-muted">
                    <MapPin className="w-4 h-4 text-secondary" />
                    <span>Hyderabad, India</span>
                  </div>

                  {/* Areas of Interest */}
                  <div className="mt-6 pt-6 border-t border-border-subtle">
                    <p className="text-xs text-muted uppercase tracking-widest mb-3">
                      Areas of Interest
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {areasOfInterest.map((area) => (
                        <span key={area} className="tech-badge">
                          {area}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </GlowCard>
          </RevealOnScroll>

          {/* Stats Grid */}
          <div className="lg:col-span-2 grid grid-cols-2 gap-4">
            {stats.map((stat, index) => (
              <RevealOnScroll key={stat.label} delay={0.1 + index * 0.1} className="h-full">
                <GlowCard className="h-full flex flex-col justify-center">
                  <div className="p-6 text-center">
                    <div className="text-3xl sm:text-4xl font-bold gradient-text mb-2">
                      <AnimatedCounter
                        value={stat.value}
                        suffix={stat.suffix}
                      />
                    </div>
                    <p className="text-sm text-muted">{stat.label}</p>
                  </div>
                </GlowCard>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
